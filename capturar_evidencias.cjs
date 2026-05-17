const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

const BASE = 'http://localhost:5173';
const OUT  = path.join(__dirname, 'evidencias');
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT);

const shot = async (page, name) => {
  const file = path.join(OUT, `${name}.png`);
  await page.screenshot({ path: file, fullPage: false });
  console.log(`📸 ${name}.png`);
  return file;
};

const delay = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    defaultViewport: { width: 1440, height: 860 }
  });
  const page = await browser.newPage();

  // ─── CP-001: Pantalla de inicio ─────────────────────────────────────────────
  await page.goto(BASE, { waitUntil: 'networkidle2' });
  await delay(2000);
  await shot(page, 'CP-001_home_screen');

  // ─── CP-002: Video de fondo en Home ─────────────────────────────────────────
  // Misma pantalla, verificamos visualmente que el video cargó
  await shot(page, 'CP-002_video_fondo');

  // ─── CP-003: Navegación al menú ─────────────────────────────────────────────
  await page.click('button.home-btn');
  await delay(1200);
  await shot(page, 'CP-003_menu_cargado');

  // ─── CP-004: Filtrar por categoría Alitas ───────────────────────────────────
  const tabs = await page.$$('button.nav-category-tab');
  // Buscar el tab "Alitas"
  for (const tab of tabs) {
    const txt = await page.evaluate(el => el.textContent, tab);
    if (txt.includes('Alitas')) { await tab.click(); break; }
  }
  await delay(800);
  await shot(page, 'CP-004_categoria_alitas');

  // ─── CP-005: Carousel de promociones (volver a Combos) ─────────────────────
  for (const tab of tabs) {
    const txt = await page.evaluate(el => el.textContent, tab);
    if (txt.includes('Combos')) { await tab.click(); break; }
  }
  await delay(6000); // esperar auto-advance
  await shot(page, 'CP-005_carousel_promo');

  // ─── CP-006: Agregar producto simple ────────────────────────────────────────
  // Click en primer botón "Agregar" (sin variante)
  const addBtns = await page.$$('button.add-to-cart-btn');
  for (const btn of addBtns) {
    const txt = await page.evaluate(el => el.textContent.trim(), btn);
    if (txt === 'Agregar') { await btn.click(); break; }
  }
  await delay(600);
  await shot(page, 'CP-006_producto_agregado_badge');

  // ─── CP-007: Modal de variante ───────────────────────────────────────────────
  for (const btn of addBtns) {
    const txt = await page.evaluate(el => el.textContent.trim(), btn);
    if (txt.includes('Elige')) { await btn.click(); break; }
  }
  await delay(600);
  await shot(page, 'CP-007_modal_variante');
  // Cerrar modal
  const closeModal = await page.$('button.close-cart-btn');
  if (closeModal) await closeModal.click();
  await delay(400);

  // ─── CP-008: Abrir carrito ───────────────────────────────────────────────────
  const cartBtn = await page.$('button[aria-label="Cart"]');
  await cartBtn.click();
  await delay(600);
  await shot(page, 'CP-008_carrito_abierto');

  // ─── CP-009: Aumentar cantidad (+) ──────────────────────────────────────────
  const plusBtns = await page.$$('button.qty-btn');
  if (plusBtns.length >= 2) await plusBtns[1].click(); // segundo = (+)
  await delay(400);
  await shot(page, 'CP-009_cantidad_aumentada');

  // ─── CP-010: Disminuir cantidad (-) hasta 1 → BUG ───────────────────────────
  if (plusBtns.length >= 1) await plusBtns[0].click(); // primero = (-)
  await delay(300);
  if (plusBtns.length >= 1) await plusBtns[0].click(); // otra vez (-)
  await delay(300);
  await shot(page, 'CP-010_item_no_se_elimina_BUG');

  // ─── CP-011: Total del carrito ───────────────────────────────────────────────
  await shot(page, 'CP-011_total_carrito');

  // ─── CP-012: Proceso de pago ─────────────────────────────────────────────────
  const pagarBtn = await page.$('button.checkout-btn');
  if (pagarBtn) await pagarBtn.click();
  await delay(800);
  await shot(page, 'CP-012_procesando_pago');
  await delay(2500);
  await shot(page, 'CP-012b_pago_exitoso');
  await delay(3500);

  // ─── CP-013: Mis Pedidos ─────────────────────────────────────────────────────
  const userBtn = await page.$('button[aria-label="Mis Pedidos"]');
  if (userBtn) await userBtn.click();
  await delay(800);
  await shot(page, 'CP-013_mis_pedidos');

  // ─── CP-014: Botón búsqueda (BUG - no funciona) ─────────────────────────────
  // Volver al menú primero
  const backBtn = await page.$('button svg'); // flecha back
  await page.evaluate(() => {
    // Click the back arrow
    const btns = Array.from(document.querySelectorAll('button'));
    const back = btns.find(b => b.querySelector('svg'));
    if (back) back.click();
  });
  await delay(600);
  const searchBtn = await page.$('button[aria-label="Search"]');
  if (searchBtn) await searchBtn.click();
  await delay(500);
  await shot(page, 'CP-014_busqueda_lupita_BUG');

  // ─── CP-015: Admin Login ─────────────────────────────────────────────────────
  const adminTabs = await page.$$('button.nav-category-tab');
  for (const tab of adminTabs) {
    const txt = await page.evaluate(el => el.textContent, tab);
    if (txt.includes('Admin')) { await tab.click(); break; }
  }
  await delay(800);
  await shot(page, 'CP-015a_admin_login_password_visible');

  // Login correcto
  const pwInput = await page.$('input[type="password"]');
  if (pwInput) {
    await pwInput.type('admin123');
    const submitBtn = await page.$('button[type="submit"]');
    if (submitBtn) await submitBtn.click();
  }
  await delay(800);
  await shot(page, 'CP-015b_admin_dashboard');

  // Cambiar estado de pedido
  const selects = await page.$$('select.action-select');
  if (selects.length > 0) {
    await selects[0].select('preparacion');
    await delay(400);
    await shot(page, 'CP-015c_estado_pedido_actualizado');
  }

  await browser.close();
  console.log('\n✅ Todas las capturas guardadas en:', OUT);
})();
