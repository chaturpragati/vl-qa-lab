class AssetsPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByTestId('page-title');
    this.searchBox = page.getByTestId('asset-search');
    this.statusFilter = page.getByTestId('status-filter');
    this.typeFilter = page.getByTestId('type-filter');
    this.lowFuelOnly = page.getByTestId('low-fuel-only');
    this.reset = page.getByTestId('reset-filters');
    this.rows = page.getByTestId('asset-row');
    this.count = page.getByTestId('result-count');
    this.pageInfo = page.getByTestId('page-info');
    this.next = page.getByTestId('page-next');
    this.prev = page.getByTestId('page-prev');
    this.noResults = page.getByTestId('no-results');
  }
  // Waits for the simulated loading to finish, so tests never need fixed sleeps.
  async open() {
    await this.page.goto('/assets.html');
    await this.rows.first().waitFor();
  }
  async search(text) { await this.searchBox.fill(text); }
  async filterByStatus(status) { await this.statusFilter.selectOption(status); }
  async sortBy(column) { await this.page.getByTestId(`th-${column}`).click(); }
}
module.exports = { AssetsPage };
