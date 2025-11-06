import { useState } from 'react';
import Navbar from '../../components/Navbar';

const Table = () => {
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');
  const [selectedRows, setSelectedRows] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const tableData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', age: 28, city: 'New York' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 32, city: 'Los Angeles' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 45, city: 'Chicago' },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', age: 29, city: 'Houston' },
    { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', age: 35, city: 'Phoenix' },
    { id: 6, name: 'Diana Prince', email: 'diana@example.com', age: 27, city: 'Philadelphia' },
    { id: 7, name: 'Ethan Hunt', email: 'ethan@example.com', age: 40, city: 'San Antonio' },
    { id: 8, name: 'Fiona Green', email: 'fiona@example.com', age: 31, city: 'San Diego' },
  ];

  const handleSort = (column) => {
    if (sortColumn === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const sortedData = [...tableData].sort((a, b) => {
    if (!sortColumn) return 0;
    const aVal = a[sortColumn];
    const bVal = b[sortColumn];
    const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
    return sortDirection === 'asc' ? comparison : -comparison;
  });

  const paginatedData = sortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const toggleRowSelection = (id) => {
    setSelectedRows(prev =>
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h1 className="mb-4">Table Exercise</h1>
        
        <div className="exercise-section">
          <h3>Documentation</h3>
          <div className="card mb-4">
            <div className="card-body">
              <h5>What you'll learn:</h5>
              <ul>
                <li>Reading table data (rows and columns)</li>
                <li>Locating specific cells in tables</li>
                <li>Handling sortable columns</li>
                <li>Working with paginated tables</li>
                <li>Selecting table rows</li>
              </ul>
              
              <h5 className="mt-3">Common Automation Scenarios:</h5>
              <ul>
                <li>Get total number of rows</li>
                <li>Get total number of columns</li>
                <li>Read data from specific cell</li>
                <li>Find row by cell value</li>
                <li>Click on sortable column header</li>
                <li>Handle pagination</li>
              </ul>
              
              <h5 className="mt-3">Locator Strategies:</h5>
              <pre className="bg-light p-3 rounded">
{`// Get table
WebElement table = driver.findElement(By.id("table"));

// Get all rows
List<WebElement> rows = table.findElements(By.tagName("tr"));

// Get specific row
WebElement row = table.findElement(By.xpath("//tr[2]"));

// Get all cells in a row
List<WebElement> cells = row.findElements(By.tagName("td"));

// Get specific cell
WebElement cell = table.findElement(By.xpath("//tr[2]/td[3]"));

// Get cell text
String cellText = cell.getText();

// Find row by cell value
WebElement row = driver.findElement(By.xpath("//td[text()='John Doe']/parent::tr"));`}
              </pre>
            </div>
          </div>
        </div>

        <div className="exercise-section">
          <h3>Interactive Examples</h3>
          
          <div className="exercise-demo">
            <h5>Simple Table</h5>
            <table className="table table-striped" id="simpleTable">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Age</th>
                  <th>City</th>
                </tr>
              </thead>
              <tbody>
                {tableData.slice(0, 4).map((row) => (
                  <tr key={row.id}>
                    <td>{row.id}</td>
                    <td>{row.name}</td>
                    <td>{row.email}</td>
                    <td>{row.age}</td>
                    <td>{row.city}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-muted">Table ID: <code>simpleTable</code></p>
          </div>

          <div className="exercise-demo">
            <h5>Sortable Table</h5>
            <table className="table table-striped table-hover" id="sortableTable">
              <thead>
                <tr>
                  <th
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleSort('id')}
                  >
                    ID {sortColumn === 'id' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                  <th
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleSort('name')}
                  >
                    Name {sortColumn === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                  <th
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleSort('email')}
                  >
                    Email {sortColumn === 'email' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                  <th
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleSort('age')}
                  >
                    Age {sortColumn === 'age' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                  <th
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleSort('city')}
                  >
                    City {sortColumn === 'city' && (sortDirection === 'asc' ? '↑' : '↓')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.map((row) => (
                  <tr key={row.id}>
                    <td>{row.id}</td>
                    <td>{row.name}</td>
                    <td>{row.email}</td>
                    <td>{row.age}</td>
                    <td>{row.city}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                <span className="mx-2">Page {currentPage} of {totalPages}</span>
                <button
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
              <p className="text-muted mb-0">Total rows: {tableData.length}</p>
            </div>
            <p className="text-muted mt-2">Table ID: <code>sortableTable</code></p>
          </div>

          <div className="exercise-demo">
            <h5>Table with Row Selection</h5>
            <table className="table table-striped" id="selectableTable">
              <thead>
                <tr>
                  <th>Select</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>City</th>
                </tr>
              </thead>
              <tbody>
                {tableData.slice(0, 5).map((row) => (
                  <tr
                    key={row.id}
                    className={selectedRows.includes(row.id) ? 'table-primary' : ''}
                    onClick={() => toggleRowSelection(row.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(row.id)}
                        onChange={() => toggleRowSelection(row.id)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </td>
                    <td>{row.name}</td>
                    <td>{row.email}</td>
                    <td>{row.city}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>Selected rows: <strong>{selectedRows.length}</strong></p>
            <p className="text-muted">Table ID: <code>selectableTable</code></p>
          </div>

          <div className="alert alert-info">
            <h5>Testing Tips:</h5>
            <ul>
              <li>Use XPath to locate specific cells: //tr[2]/td[3]</li>
              <li>Iterate through rows to find specific data</li>
              <li>Handle dynamic table data with waits</li>
              <li>Use explicit waits for sort/pagination operations</li>
              <li>Verify table structure before reading data</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Table;

