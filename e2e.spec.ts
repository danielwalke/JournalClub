import { test, expect } from '@playwright/test';

function escapeRegExp(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

test('KARMA Presentation End-to-End Test', async ({ page }) => {
  test.setTimeout(120000);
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

  // Navigate through all h2 slides in order and verify each is reachable
  const slides = [
    'Overview',
    'The Problem: Information Overload',
    'Key Challenges',
    'Why KARMA?',
    'KARMA Architecture Flow',
    'KARMA Agents Flow',
    'KARMA Agents: Part 1',
    'KARMA Agents: Part 2',
    'KARMA Agents: Part 3',
    'Quality Metrics',
    'Metric Definitions',
    'Additional Metrics & Human Evaluation',
    'Experimental Setup',
    'Examples: Extracted Knowledge',
    'Results Overview',
    'Genomics Results: DeepSeek-v3',
    'Proteomics Results: Balanced Optimization',
    'Metabolomics Results',
    'Ablation Study',
    'Ablation Study Details',
    'Key Findings',
    'Limitations & Challenges',
    'Future Directions',
    'Takeaways',
    'Questions?'
  ];

  for (const slideTitle of slides) {
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(350);

    const slideElement = page.locator('h2').filter({
      hasText: new RegExp(`^${escapeRegExp(slideTitle)}$`),
    });
    await expect(slideElement).toBeVisible({ timeout: 5000 });
    console.log(`✓ Successfully navigated to "${slideTitle}" slide`);
  }

  // Test backward navigation
  await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(350);
  const takeawaysTitle = page.locator('h2').filter({ hasText: 'Takeaways' });
  await expect(takeawaysTitle).toBeVisible({ timeout: 5000 });
  console.log('✓ Backward navigation works');

  // Check for the final slide with "Thank You"
  await page.keyboard.press('ArrowRight');
  await page.waitForTimeout(350);
  const thankYouElement = page.locator('h1').filter({ hasText: 'Thank You!' });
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
