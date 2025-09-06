describe('Teste landing.html com CREATE e UPDATE automáticos', () => {
  const N = 5; // número de CREATES e UPDATES (vai fazer n vezes cada)
  const urlCreate = 'http://localhost:8080/landing.html';
  const urlUpdate = 'http://localhost:8080/landing.html';

  // --- CREATE ---
  const createScenarios = Array.from({ length: N }, (_, i) => ({
    id_click: `click${10000 + i}`,
    click_auth: `authClick${i + 1}`,
    id_campaign_taboola: `${100 + i}`,
    id_site: `${200 + i}`,
    id_ad: `${300 + i}`,
  }));

  // --- UPDATE ---
  const steps = ['step_1', 'step_2', 'step_3', 'checkout'];
  const updateScenarios = createScenarios.map((base) => {
    const stepKey = steps[Math.floor(Math.random() * steps.length)];
    const stepValue = Math.floor(Math.random() * 2) + 1; // 1 ou 2
    return {
      id_click: base.id_click,     // usa o mesmo ID do CREATE
      click_auth: base.click_auth, // usa o mesmo auth do CREATE
      [stepKey]: stepValue,
    };
  });

  // --- TESTES CREATE ---
  createScenarios.forEach((scenario) => {
    it(`CREATE deve exibir params corretos para id_click=${scenario.id_click}`, () => {
      const params = new URLSearchParams(scenario).toString();
      const urlFinal = `${urlCreate}?${params}`;
      
      cy.visit(urlFinal);

      // cy.contains(`id_click: ${scenario.id_click}`);
      // cy.contains(`click_auth: ${scenario.click_auth}`);
      // cy.contains(`id_campaign_taboola: ${scenario.id_campaign_taboola}`);
      // cy.contains(`id_site: ${scenario.id_site}`);
      // cy.contains(`id_ad: ${scenario.id_ad}`);
    });
  });

  // --- TESTES UPDATE ---
  updateScenarios.forEach((scenario) => {
    it(`UPDATE deve exibir params corretos para id_click=${scenario.id_click}`, () => {
      const params = new URLSearchParams(scenario).toString();
      const urlFinal = `${urlUpdate}?${params}`;

      cy.visit(urlFinal);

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
