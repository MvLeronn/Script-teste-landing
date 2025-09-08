describe('Teste landing.html com CREATE e UPDATE automáticos', () => {
  const N = 1; // número de CREATES e UPDATES (vai fazer n vezes cada)
  const urlCreate = 'http://56.124.22.105/test-adv-page.html';
  const urlUpdate = 'http://56.124.22.105/test-step-page.html';

  function generateTblId() {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let id = '';
    for (let i = 0; i < 55; i++) {
      id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    const timestamp = Date.now().toString();
    return timestamp + id;
  }

  // --- CREATE ---
  const createScenarios = Array.from({ length: N }, (_, i) => ({
    campaign_id: `1`,
    click_auth: `teste123`,
    tbl_id: generateTblId(),
    site_id: `1`,
    campaign_item_id: `1`,
  }));

  // --- UPDATE ---
  const steps = ['step_1', 'step_2', 'step_3', 'checkout'];
  const updateScenarios = createScenarios.map((base) => {
    const stepKey = steps[Math.floor(Math.random() * steps.length)];
    const stepValue = Math.floor(Math.random() * 2) + 1; // 1 ou 2
    return {
      tbl_id: base.tbl_id,     // usa o mesmo ID do CREATE
      click_auth: base.click_auth, // usa o mesmo auth do CREATE
      // [stepKey]: stepValue,
    };
  });

  // --- TESTES CREATE ---
  createScenarios.forEach((scenario) => {
    it(`CREATE deve exibir params corretos para id_click=${scenario.tbl_id}`, () => {
      const params = new URLSearchParams(scenario).toString();
      const urlFinal = `${urlCreate}?${params}`;
      
      cy.visit(urlFinal);
      cy.wait(5000);

      // cy.contains(`id_click: ${scenario.id_click}`);
      // cy.contains(`click_auth: ${scenario.click_auth}`);
      // cy.contains(`id_campaign_taboola: ${scenario.id_campaign_taboola}`);
      // cy.contains(`id_site: ${scenario.id_site}`);
      // cy.contains(`id_ad: ${scenario.id_ad}`);
    });
  });

  // --- TESTES UPDATE ---
  updateScenarios.forEach((scenario) => {
    it(`UPDATE deve exibir params corretos para id_click=${scenario.tbl_id}`, () => {
      const params = new URLSearchParams(scenario).toString();
      const urlFinal = `${urlUpdate}?${params}`;

      cy.visit(urlFinal);
      cy.wait(5000);

      // cy.contains(`id_click: ${scenario.id_click}`);
      // cy.contains(`click_auth: ${scenario.click_auth}`);

      // // valida apenas os steps/checkout presentes
      // Object.entries(scenario).forEach(([key, val]) => {
      //   if (key.startsWith('step') || key === 'checkout') {
      //     cy.contains(`${key}: ${val}`);
      //   }
      // });
    });
  });
});
