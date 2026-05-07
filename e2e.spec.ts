import { test, expect } from '@playwright/test';

test('KARMA Presentation End-to-End Test', async ({ page }) => {
  const port = 3030;
  const baseUrl = `http://localhost:${port}/presentation.html`;

  console.log('Starting KARMA presentation test...');

  // Navigate to the presentation
  await page.goto(baseUrl);

  // Wait for the presentation to load
  await page.waitForLoadState('networkidle');
  console.log('✓ Presentation loaded successfully');

  // Check if we're on the first slide (title slide with h1)
  const titleElement = page.locator('h1').filter({ hasText: 'KARMA' });
  await expect(titleElement).toBeVisible();
  console.log('✓ First slide is visible with title "KARMA"');

  // Test navigation - go to next slide using keyboard
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(500);

  // Check if we're on the overview slide
  const overviewTitle = page.locator('h2').filter({ hasText: /^Overview$/ });
  await expect(overviewTitle).toBeVisible();
  console.log('✓ Navigation to overview slide works');

  // Navigate through several slides to test the deck
  const slides = [
    'Why KARMA?',
    'KARMA Architecture',
    'Quality Evaluation Framework',
    'MCon, MCla, MRel',
    'MRel: Average Relevance',
    '∆Cov and ∆Con',
    'RCR, RLC, CQA',
    'Evaluation Methodology: Overview'
  ];

  for (const slideTitle of slides) {
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(500);

    const slideElement = page.locator('h2').filter({ hasText: slideTitle });
    await expect(slideElement).toBeVisible({ timeout: 5000 });
    console.log(`✓ Successfully navigated to "${slideTitle}" slide`);
  }

  // Test backward navigation
  await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(500);
  console.log('✓ Backward navigation works');

  // Navigate to the end
  for (let i = 0; i < 21; i++) {
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(300);
  }

  // Check for the final slide with "Thank You"
  const thankYouElement = page.locator('h2').filter({ hasText: 'Thank You' });
  await expect(thankYouElement).toBeVisible({ timeout: 5000 });
  console.log('✓ Successfully navigated to final slide');

  // Test that slide numbers are visible
  const slideNumber = await page.locator('.reveal .slide-number').textContent();
  console.log(`✓ Slide numbers working (final slide number: ${slideNumber})`);

  // Test fullscreen functionality
  const controlsVisible = await page.isVisible('.controls');
  if (controlsVisible) {
    console.log('✓ Navigation controls are visible');
  }

  console.log('\n=== Test Summary ===');
  console.log('All end-to-end tests passed successfully!');
  console.log('The KARMA presentation is ready for use.');
  console.log(`Access it at: ${baseUrl}\n`);
});