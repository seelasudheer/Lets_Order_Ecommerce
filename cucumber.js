export default {
  default: {
    import: ['tests/steps/**/*.js'],
    paths: ['tests/features/**/*.feature'],
    format: ['progress', 'html:reports/cucumber-report.html'],
    publishQuiet: true
  }
};
