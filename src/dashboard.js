/**
 * Dashboard component
 * VERSION: feature/add-dashboard branch
 * Enhanced dashboard with widgets
 */

class Dashboard {
  constructor() {
    this.widgets = [];
    this.theme = 'light';
  }

  addWidget(widget) {
    this.widgets.push(widget);
  }

  render() {
    const widgetsHtml = this.widgets.map(w => `<div class="widget">${w}</div>`).join('');
    return `<div class="dashboard theme-${this.theme}">${widgetsHtml}</div>`;
  }

  setTheme(theme) {
    this.theme = theme;
  }
}

module.exports = Dashboard;
