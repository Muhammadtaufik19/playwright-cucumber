

module.exports ={
    default: {
        paths: [
            "src/tests/features"
        ],
        dryRun: false,
        format: [
            "progress-bar",
            "summary",
            "json:reports/cucumber-report.json", // Generates a JSON report
            "html:reports/cucumber-report.html"
        ],
        formatOptions: {
            colorsEnabled: true,
            snippetInterface: "async-await"
        },
        require: [
            "src/tests/step-definitions/*.js",
            "src/tests/playwright.config.js"
        ],
        requireModule: [],
        tags: process.env.CUCUMBER_TAGS || '@Login or @smoke-test',
        timeout: 10000
    }
}
