# WebstaurantStore Outlet — Performance Test Project

**Tester:** Greeshma Bejugam
**Date:** March 26, 2026
**Tool:** Apache JMeter 5.6.3

---

## Overview

This project contains a load test conducted against the [WebstaurantStore Outlet](https://www.webstaurantstore.com/outlet.html) product pages. The goal was to evaluate page performance under a controlled, sustained traffic rate without impacting the live production environment.

For the full analysis, findings, and recommendations, see [`docs/performance-assessment.md`](docs/performance-assessment.md).

---

## Key Results

| Metric | Value |
|---|---|
| Total Requests | 72 |
| Test Duration | 15 minutes |
| Average Response Time | 348.54 ms |
| 90th Percentile | 571 ms |
| Error Rate | 0.00% |
| APDEX Score | 0.924 (Good) |

---

## Project Structure

```
├── README.md
├── test-plans/
│   └── Webstaurant Outlet Page Load Test.jmx   # JMeter test plan
├── test-data/
│   ├── scrape_urls.py                           # Python script to scrape product URLs
│   └── product_urls.csv                         # 115 outlet product page URLs
├── results/
│   ├── results.jtl                              # Raw JMeter results
│   └── report/                                  # HTML dashboard (open index.html)
└── docs/
    └── performance-assessment.md               # Full assessment report
```

---

## How to Run the Test

### Prerequisites
- [Apache JMeter 5.6.3+](https://jmeter.apache.org/download_jmeter.cgi)
- Java 8 or higher

### Steps

**1. Clone the repository**
```bash
git clone https://github.com/greeshmabejugam/jmeter-performance-tests.git
cd jmeter-performance-tests
```

**2. (Optional) Re-scrape product URLs**
```bash
pip install requests beautifulsoup4
python test-data/scrape_urls.py
```

**3. Run the test in CLI mode**
```bash
jmeter -n \
  -t "test-plans/Webstaurant Outlet Page Load Test.jmx" \
  -l results/results.jtl \
  -e -o results/report/
```

**4. View the HTML report**

Open `results/report/index.html` in your browser.

---

## Test Configuration

| Parameter | Value |
|---|---|
| Target | WebstaurantStore Outlet product pages |
| Duration | 15 minutes |
| Max Rate | 5 RPM (1 request every 12 seconds) |
| Threads | 1 virtual user |
| URL Pool | 115 randomized product pages |
| Environment | macOS (compatible with Windows 10) |

> A single thread with a 12-second constant timer was used to achieve exactly 5 RPM — appropriate for a polite, non-invasive performance crawl of a live production site.

---

## Summary

The outlet pages performed well overall — zero errors, sub-700ms maximum response time, and an APDEX score of **0.924**. The primary opportunity for improvement is reducing response times for the ~10% of pages that exceeded the 500ms satisfaction threshold.

See [`docs/performance-assessment.md`](docs/performance-assessment.md) for the full breakdown including metrics explained, strengths, and prioritized recommendations.
