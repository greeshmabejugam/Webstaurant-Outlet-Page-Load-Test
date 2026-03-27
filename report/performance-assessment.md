# Performance Assessment Report
## WebstaurantStore Outlet Product Pages — Load Test

**Date:** March 27, 2026
**Tester:** Greeshma Therala
**Tool:** Apache JMeter 5.6.3
**Environment:** macOS (compatible with Windows 10)

---

## 1. Executive Summary

A load test was conducted against the WebstaurantStore Outlet product pages to evaluate their
performance under a sustained, controlled traffic rate. The test ran for 15 minutes at a maximum
of 5 requests per minute (RPM), sampling 72 randomized product pages.

Overall, the pages performed **well**, with an average response time of **348.54ms**, zero errors,
and an APDEX score of **0.924** — indicating that the majority of users would have a satisfactory
experience. However, some pages exceeded the 500ms satisfaction threshold, which presents an
opportunity for optimization.

---

## 2. Test Configuration

| Parameter | Value |
|---|---|
| Target URL | https://www.webstaurantstore.com/outlet.html |
| Test Duration | 15 minutes (900 seconds) |
| Maximum Rate | 5 RPM (1 request every 12 seconds) |
| Number of Threads | 1 (virtual user) |
| URL Sampling | Randomized from 115 outlet product pages |
| Tool | Apache JMeter 5.6.3 |
| Timer | Constant Timer — 12,000ms delay |

### Why 1 Thread at 5 RPM?

The requirement specified a maximum of 5 RPM total throughput. Using a single virtual user with
a 12-second constant timer between requests achieves exactly this rate without exceeding the
limit. This approach simulates a controlled, polite crawl of the site — appropriate for
performance assessment without stressing the live production environment.

---

## 3. Test Approach

### 3.1 URL Collection

A Python script (`scrape_urls.py`) was written to scrape all available product URLs from the
outlet page. This produced a CSV file (`product_urls.csv`) containing 115 unique product page
paths matching the pattern `/outlet/{product-code}/{id}.html`.

### 3.2 Randomized Sampling

JMeter's CSV Data Set Config element was used to feed URLs from the CSV file sequentially.
The CSV was pre-shuffled to ensure randomized sampling across different product pages,
preventing repeated testing of the same page and ensuring a representative sample of the
outlet catalog.

### 3.3 Load Execution

The test was executed in JMeter's non-GUI (CLI) mode as recommended for accurate performance
measurement:

```bash
jmeter -n -t "Webstaurant Outlet Page Load Test.jmx" -l results.jtl -e -o report/
```

---

## 4. Results

### 4.1 Summary Metrics

| Metric | Value |
|---|---|
| Total Requests | 72 |
| Test Duration | 15 minutes |
| Throughput | 0.08 requests/second (~5 RPM) |
| Average Response Time | 348.54 ms |
| Minimum Response Time | 163 ms |
| Maximum Response Time | 690 ms |
| 90th Percentile | 571 ms |
| 95th Percentile | 648.85 ms |
| 99th Percentile | 690 ms |
| Error Rate | 0.00% |
| APDEX Score | 0.924 |

### 4.2 Why 72 Requests Instead of 75?

At exactly 5 RPM over 15 minutes, the theoretical maximum is 75 requests. The actual count of
72 is expected because each iteration includes not just the 12-second timer delay but also the
actual HTTP request processing time (~350ms on average). This means each cycle takes
approximately 12.35 seconds, resulting in:

```
900 seconds ÷ 12.35 seconds ≈ 72 requests
```

This is normal and expected behavior.

---

## 5. Metrics Explained

### 5.1 Response Time (Average, Min, Max)

Response time measures how long it takes from sending a request to receiving the complete
response from the server.

- **Average (348.54ms):** On average, product pages load in just under 350 milliseconds.
  This is a good result for a dynamic e-commerce page that loads product details, images,
  and pricing in real time.
- **Minimum (163ms):** The fastest page loaded in 163ms — likely a simpler product page
  with fewer assets or one that benefited from server-side caching.
- **Maximum (690ms):** The slowest page took 690ms — still under 1 second, but worth
  investigating. This could be a page with more complex content, larger images, or one
  that bypassed the cache.

### 5.2 Percentiles (90th, 95th, 99th)

Percentiles are more meaningful than averages for understanding real user experience because
averages can be skewed by outliers.

- **90th percentile (571ms):** 90% of requests completed within 571ms. This means only
  10% of users experienced response times above this value.
- **95th percentile (648.85ms):** 95% of requests completed within ~649ms.
- **99th percentile (690ms):** 99% of requests completed within 690ms. Virtually all
  users experienced sub-700ms response times — a strong result.

The fact that the 90th percentile (571ms) exceeds the APDEX satisfaction threshold of 500ms
explains why the APDEX score is 0.924 rather than a perfect 1.00.

### 5.3 Throughput

Throughput measures the actual number of requests the server processed per unit of time.

- **0.08 requests/second = ~4.8 RPM** — this confirms the test stayed within the required
  5 RPM maximum throughout the entire 15-minute run.

### 5.4 Error Rate (0.00%)

Zero errors across all 72 requests means the server returned valid HTTP 200 responses for
every product page tested. This indicates strong reliability and stability — no timeouts,
no 404 Not Found errors, and no 500 Server Errors occurred during the test period.

### 5.5 APDEX Score (0.924)

APDEX (Application Performance Index) is an industry-standard score that measures user
satisfaction with response times on a scale from 0 to 1.

| Score Range | Rating |
|---|---|
| 1.00 | Perfect |
| 0.94 – 1.00 | Excellent |
| **0.85 – 0.94** | **Good ← WebstaurantStore Outlet** |
| 0.70 – 0.85 | Fair |
| Below 0.70 | Poor |

APDEX is calculated using two thresholds:
- **Satisfied:** Response time < 500ms
- **Tolerating:** Response time between 500ms and 2000ms
- **Frustrated:** Response time > 2000ms

A score of **0.924** indicates that approximately **92.4% of users** would be satisfied with
the performance of these pages. No requests fell into the "Frustrated" category (all were
under 700ms), but some fell into "Tolerating" (between 500ms and 2000ms), which slightly
reduced the score from a perfect 1.00.

---

## 6. Performance Assessment

### 6.1 Strengths

- **Zero error rate** — the outlet pages are highly stable and reliable under the tested load.
- **Sub-700ms maximum response time** — even the slowest page loaded in under 1 second.
- **Consistent throughput** — the server maintained steady response times throughout the
  15-minute test with no signs of degradation over time.
- **Strong APDEX score of 0.924** — classified as "Good," indicating a positive user
  experience for the vast majority of requests.

### 6.2 Areas for Improvement

- **90th percentile exceeds 500ms satisfaction threshold** — 10% of requests took longer
  than 571ms, pushing some users into the "Tolerating" category. Investigating the slower
  product pages could identify common causes such as larger image sizes, more complex
  page structures, or cache misses.
- **Gap between Min (163ms) and Max (690ms)** — the 527ms range between the fastest and
  slowest pages suggests inconsistent performance across the outlet catalog. Some pages are
  significantly faster than others, which may indicate uneven content optimization.

---

## 7. Recommendations

| Priority | Recommendation | Expected Impact |
|---|---|---|
| High | Investigate product pages with response times above 500ms | Improve APDEX toward 1.00 |
| High | Ensure server-side caching is enabled for product pages | Reduce response times for repeat visits |
| Medium | Optimize product images (compression, lazy loading) | Reduce page size, improve load times |
| Medium | Use a Content Delivery Network (CDN) | Reduce latency for geographically distributed users |
| Low | Run tests at different times of day | Identify if response times vary with server load |
| Low | Increase test duration and sample size for deeper analysis | More statistically significant results |

---

## 8. Conclusion

The WebstaurantStore Outlet product pages demonstrate solid performance under a controlled
load of 5 RPM over 15 minutes. With an average response time of 348.54ms, zero errors, and
an APDEX score of 0.924, the pages provide a good user experience for the majority of visitors.

The primary opportunity for improvement lies in reducing response times for the slower pages
(those exceeding 500ms) to push the APDEX score into the "Excellent" range. This can be
achieved through image optimization, improved caching strategies, and CDN implementation.

No critical performance issues were identified during this test. The outlet pages are stable,
reliable, and perform within acceptable benchmarks for a production e-commerce environment.

---

*Report generated using Apache JMeter 5.6.3*
*Raw results available in: `results.jtl`*
*HTML Dashboard available in: `report/index.html`*
