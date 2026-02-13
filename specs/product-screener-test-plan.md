# Product Screener Tool Test Plan

## Application Overview

The iShares Product Screener is a comprehensive ETF discovery and comparison tool that enables users to search, filter, sort, and compare ETF products. Users can filter by asset class, market/region, and product range, search by keyword/ticker, sort by various metrics, compare multiple funds, and download fund data. The tool displays detailed fund information including expense ratios, inception dates, net assets, yields, and performance metrics.

## Test Scenarios

### 1. Search and Discovery

**Seed:** `tests/seed.spec.ts`

#### 1.1. Search by Fund Name

**File:** `tests/search-and-discovery/search-by-fund-name.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Enter a fund name (e.g., 'iShares Core S&P 500') in the search box
    - expect: Search field is populated with the fund name
  3. Press Enter or wait for search results to auto-populate
    - expect: Results are filtered to show only matching funds
    - expect: The matching fund appears in the results
  4. Clear the search box
    - expect: All available ETFs are displayed again

#### 1.2. Search by Ticker Symbol

**File:** `tests/search-and-discovery/search-by-ticker.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Enter a ticker symbol (e.g., 'IVV') in the search box
    - expect: Search field is populated with the ticker
  3. Press Enter or wait for search results
    - expect: Results are filtered to show the matching fund (IVV)
  4. Clear the search box
    - expect: All ETFs are displayed again

#### 1.3. Search with No Results

**File:** `tests/search-and-discovery/search-no-results.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Enter a non-existent fund name (e.g., 'XXXXX') in the search box
    - expect: Search field is populated
  3. Press Enter or wait for results
    - expect: No results are displayed or appropriate no-results message appears

### 2. Filtering Functionality

**Seed:** `tests/seed.spec.ts`

#### 2.1. Filter by Asset Class

**File:** `tests/filtering/filter-by-asset-class.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded with 470 ETFs
  2. Click on the 'Asset class' filter button
    - expect: Asset class filter dropdown opens showing Equity, Fixed Income, Multi Asset, Real Estate, Commodity, Cash, Digital Assets options
  3. Select the 'Equity' checkbox
    - expect: Equity checkbox is checked
    - expect: Results are filtered to show only equity ETFs
  4. Uncheck the 'Equity' checkbox
    - expect: All ETFs are displayed again

#### 2.2. Filter by Multiple Asset Classes

**File:** `tests/filtering/filter-multi-asset-class.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Click on the 'Asset class' filter button
    - expect: Filter dropdown opens
  3. Select both 'Equity' and 'Fixed Income' checkboxes
    - expect: Both checkboxes are checked
    - expect: Results show funds from both asset classes
  4. Unselect all checkboxes
    - expect: All filters are removed

#### 2.3. Filter by Markets and Regions

**File:** `tests/filtering/filter-by-markets-regions.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Click on the 'Markets & regions' filter button
    - expect: Markets & regions filter dropdown opens
  3. Select a specific region option
    - expect: Region checkbox is checked
    - expect: Results are filtered accordingly
  4. Unselect the region
    - expect: All funds are displayed

#### 2.4. Filter by Product Range

**File:** `tests/filtering/filter-by-product-range.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Click on the 'Product range' filter button
    - expect: Product range filter dropdown opens
  3. Select a product range option
    - expect: Option is selected
    - expect: Results are filtered to show only matching product range
  4. Clear the filter
    - expect: All product ranges are displayed

#### 2.5. Combined Multiple Filters

**File:** `tests/filtering/combined-filters.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Apply Asset class filter (Equity)
    - expect: Equity filter is applied
  3. Apply Markets & regions filter
    - expect: Region filter is applied
  4. Click 'Reset All' button
    - expect: All filters are cleared
    - expect: All 470 ETFs are displayed

### 3. Sorting and Column Management

**Seed:** `tests/seed.spec.ts`

#### 3.1. Sort by Net Assets

**File:** `tests/sorting/sort-by-net-assets.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Results are initially sorted by Net Assets descending
  2. Click on 'Net Assets (USD)' column header
    - expect: Sorting reverses to ascending order
  3. Click the same column header again
    - expect: Sorting returns to descending order

#### 3.2. Sort by Expense Ratio

**File:** `tests/sorting/sort-by-expense-ratio.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Click on 'Gross Expense Ratio (%)' column header
    - expect: Results are sorted by expense ratio in ascending order
  3. Click on 'Net Expense Ratio (%)' column header
    - expect: Results are sorted by net expense ratio

#### 3.3. Sort by Fund Name

**File:** `tests/sorting/sort-by-fund-name.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Click on 'Ticker Fund Name' column header
    - expect: Results are sorted alphabetically by fund name
  3. Click the same column header again
    - expect: Sorting is reversed to descending order

#### 3.4. Sort by Performance Metrics

**File:** `tests/sorting/sort-by-performance.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Click on 'YTD Return (%)' column header
    - expect: Results are sorted by YTD return
  3. Click on '12m Trailing Yield (%)' column header
    - expect: Results are sorted by trailing yield

### 4. Comparison Functionality

**Seed:** `tests/seed.spec.ts`

#### 4.1. Select Single Fund for Comparison

**File:** `tests/comparison/select-single-fund.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Click the 'Add to compare' checkbox for the first fund
    - expect: Checkbox is checked
    - expect: Compare basket counter shows 1
  3. Uncheck the checkbox
    - expect: Checkbox is unchecked
    - expect: Counter returns to 0

#### 4.2. Select Multiple Funds for Comparison

**File:** `tests/comparison/select-multiple-funds.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Select checkboxes for the first three funds
    - expect: All three are checked
    - expect: Compare basket shows 3
  3. Click the 'Compare basket' button
    - expect: User is navigated to comparison page
    - expect: Comparison displays all three selected funds side-by-side

#### 4.3. Compare Button Visibility

**File:** `tests/comparison/compare-button-visibility.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Verify the 'Compare basket' button is visible in the header
    - expect: Compare button is displayed at the top of page
  3. Select one or more funds for comparison
    - expect: Compare button remains visible and active

### 5. Data Display and Tables

**Seed:** `tests/seed.spec.ts`

#### 5.1. Verify Table Columns Display

**File:** `tests/data-display/verify-table-columns.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Verify all expected columns are visible in the table
    - expect: Ticker/Fund Name column is present
    - expect: Inception Date column is present
    - expect: Gross Expense Ratio column is present
    - expect: Net Expense Ratio column is present
    - expect: Net Assets column is present
    - expect: Yield and Return columns are present

#### 5.2. Change Data View

**File:** `tests/data-display/change-data-view.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: 'Key Facts' data view is selected by default
  2. Click on the 'Data view' dropdown button
    - expect: Data view options are displayed
  3. Select a different data view option
    - expect: Columns change to reflect the selected view
    - expect: Table updates with new data

#### 5.3. Navigate to Fund Details

**File:** `tests/data-display/navigate-fund-details.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Click on a fund name link in the table
    - expect: User is navigated to the fund's detail page
    - expect: Fund details are displayed
  3. Use browser back button to return to screener
    - expect: User returns to the screener with previous filters preserved

#### 5.4. Download Factsheet

**File:** `tests/data-display/download-factsheet.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Locate and click a 'Factsheet' link
    - expect: Link is clickable
    - expect: PDF file is downloaded or opened

### 6. Download and Export

**Seed:** `tests/seed.spec.ts`

#### 6.1. Download All Results

**File:** `tests/download/download-all-results.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Click the 'Download' button
    - expect: Download is initiated
    - expect: File is downloaded containing all ETF data

#### 6.2. Download Filtered Results

**File:** `tests/download/download-filtered-results.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Apply Asset class filter (Equity)
    - expect: Results show only equity funds
  3. Click the 'Download' button
    - expect: Download is initiated
    - expect: Downloaded file contains only equity fund data

#### 6.3. Download Sorted Results

**File:** `tests/download/download-sorted-results.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Sort by 'Gross Expense Ratio' ascending
    - expect: Results are sorted by expense ratio
  3. Click the 'Download' button
    - expect: File is downloaded with sorted data

### 7. Reset and State Management

**Seed:** `tests/seed.spec.ts`

#### 7.1. Reset All Filters

**File:** `tests/reset/reset-all-filters.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Apply multiple filters and search criteria
    - expect: Filters and search are applied
  3. Click the 'Reset All' button
    - expect: All filters are cleared
    - expect: Search box is emptied
    - expect: All 470 ETFs are displayed

#### 7.2. Reset Individual Filter

**File:** `tests/reset/reset-individual-filter.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Apply an Asset class filter
    - expect: Filter is applied
  3. Open the Asset class filter dropdown and click Reset
    - expect: Only that filter is reset
    - expect: Results update

#### 7.3. Preserve URL Parameters on Reload

**File:** `tests/reset/preserve-url-state.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Apply filters and note the URL
    - expect: URL contains filter parameters
  3. Reload the page
    - expect: Filters are preserved
    - expect: Results match the applied filters

### 8. Error Handling and Edge Cases

**Seed:** `tests/seed.spec.ts`

#### 8.1. Large Fund List Performance

**File:** `tests/edge-cases/large-list-performance.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page with all 470 ETFs
    - expect: All funds load successfully
  2. Scroll through the entire list
    - expect: Page scrolls smoothly without lag
  3. Apply sorting to the full list
    - expect: Sorting completes quickly
    - expect: Results are correctly ordered

#### 8.2. Search with Special Characters

**File:** `tests/edge-cases/special-characters-search.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Enter special characters in search (e.g., '@#$')
    - expect: Search handles gracefully
    - expect: No results or appropriate handling

#### 8.3. Navigation Back from Fund Detail

**File:** `tests/edge-cases/navigate-back.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Apply filters and select funds
    - expect: Filters and selections are applied
  3. Click a fund link to navigate to detail page
    - expect: Fund detail page loads
  4. Use browser back button
    - expect: Returns to screener with filters preserved

### 9. Accessibility and User Experience

**Seed:** `tests/seed.spec.ts`

#### 9.1. Keyboard Navigation Support

**File:** `tests/accessibility/keyboard-navigation.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Use Tab key to navigate through all interactive elements
    - expect: All buttons, inputs, and filters are reachable via Tab
    - expect: Focus is visible on each element
  3. Use Enter and Space keys to activate elements
    - expect: Buttons activate with Enter
    - expect: Dropdowns open with Space

#### 9.2. Help Information Display

**File:** `tests/accessibility/help-information.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: Product Screener page is loaded
  2. Locate 'More Info' buttons or help icons
    - expect: Help icons are visible
  3. Click on a 'More Info' button
    - expect: Helpful tooltip or information appears
    - expect: Information explains the metric or feature

#### 9.3. Filter Accessibility and Clarity

**File:** `tests/accessibility/filter-clarity.spec.ts`

**Steps:**
  1. Navigate to the iShares ETF Product Screener page
    - expect: All filter buttons are clearly labeled
  2. Click on each filter button
    - expect: Filter options are clearly labeled
    - expect: Selected options are visually indicated
  3. Verify filtering is intuitive
    - expect: Users can easily understand how to apply multiple filters
