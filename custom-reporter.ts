import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter';

export default class CustomReporter implements Reporter {
  private passed: string[] = [];
  private failed: string[] = [];
  private skipped: string[] = [];

  onTestEnd(test: TestCase, result: TestResult): void {
    const fullName = `${test.parent.title} › ${test.title}`;
    const errorMessage = result.errors[0]?.message ?? '';

    if (result.status === 'timedOut' || errorMessage.toLowerCase().includes('timeout')) {
      this.failed.push(`${fullName} - Timed out`);
    } else if (result.status === 'interrupted') {
      this.failed.push(`${fullName} - Interrupted`);
    } else if (result.status === 'failed') {
      this.failed.push(fullName);
    } else if (result.status === 'passed') {
      this.passed.push(fullName);
    } else if (result.status === 'skipped') {
      this.skipped.push(fullName);
    }
  }

  private static readonly maxListed = 10;

  private static logTitles(titles: string[]): void {
    const shown = titles.slice(0, CustomReporter.maxListed);
    shown.forEach((title) => console.log(`  • ${title}`));

    const remaining = titles.length - shown.length;
    if (remaining > 0) {
      console.log(`  . . . ${remaining} Items more`);
    }
  }

  onEnd(): void {
    console.log('\n========== 🧪 Report ==========');
    console.log(`✅ Passed: ${this.passed.length}`);
    CustomReporter.logTitles(this.passed);

    console.log(`❌ Failed: ${this.failed.length}`);
    this.failed.forEach((title) => console.log(`  • ${title}`));

    console.log(`⚠️ Skipped: ${this.skipped.length}`);
    this.skipped.forEach((title) => console.log(`  • ${title}`));
    console.log('====================================\n');
  }
}
