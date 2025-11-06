import { useState } from 'react';
import Navbar from '../../components/Navbar';

const DragDrop = () => {
  const [droppedItems, setDroppedItems] = useState([]);
  const [dragOver, setDragOver] = useState(false);

  const handleDragStart = (e, itemId) => {
    e.dataTransfer.setData('text/plain', itemId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const itemId = e.dataTransfer.getData('text/plain');
    if (!droppedItems.includes(itemId)) {
      setDroppedItems([...droppedItems, itemId]);
    }
  };

  const resetDropZone = () => {
    setDroppedItems([]);
  };

  const draggableItems = ['Item 1', 'Item 2', 'Item 3', 'Item 4'];

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h1 className="mb-4">Drag & Drop Exercise</h1>
        
        <div className="exercise-section">
          <h3>Documentation</h3>
          <div className="card mb-4">
            <div className="card-body">
              <h5>What you'll learn:</h5>
              <ul>
                <li>Dragging elements to drop zones</li>
                <li>Handling drag and drop events</li>
                <li>Multiple draggable items</li>
                <li>Visual feedback during drag operations</li>
              </ul>
              
              <h5 className="mt-3">Common Automation Scenarios:</h5>
              <ul>
                <li>Drag element from source location</li>
                <li>Drop element to target location</li>
                <li>Verify element is dropped correctly</li>
                <li>Handle multiple drag and drop operations</li>
              </ul>
              
              <h5 className="mt-3">Locator Strategies:</h5>
              <pre className="bg-light p-3 rounded">
{`// Using Actions class
Actions actions = new Actions(driver);

// Drag and drop
WebElement source = driver.findElement(By.id("draggable"));
WebElement target = driver.findElement(By.id("droppable"));
actions.dragAndDrop(source, target).perform();

// Drag and drop by offset
actions.dragAndDropBy(source, 100, 100).perform();

// Click and hold, then move and release
actions.clickAndHold(source)
       .moveToElement(target)
       .release()
       .perform();`}
              </pre>
            </div>
          </div>
        </div>

        <div className="exercise-section">
          <h3>Interactive Examples</h3>
          
          <div className="exercise-demo">
            <h5>Simple Drag & Drop</h5>
            <div className="d-flex justify-content-between mb-3">
              <div>
                <h6>Draggable Items:</h6>
                {draggableItems.map((item, index) => (
                  <div
                    key={index}
                    id={`draggable${index + 1}`}
                    className="drag-item"
                    draggable="true"
                    onDragStart={(e) => handleDragStart(e, item)}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
            
            <div
              id="dropZone"
              className={`drop-zone ${dragOver ? 'drag-over' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <p>Drop Zone</p>
              {droppedItems.length > 0 ? (
                <div>
                  <p><strong>Dropped Items:</strong></p>
                  {droppedItems.map((item, index) => (
                    <span key={index} className="badge bg-primary me-2">{item}</span>
                  ))}
                </div>
              ) : (
                <p className="text-muted">Drag items here</p>
              )}
            </div>
            <button className="btn btn-secondary mt-2" onClick={resetDropZone}>
              Reset
            </button>
          </div>

          <div className="exercise-demo">
            <h5>Multiple Drop Zones</h5>
            <div className="row">
              <div className="col-md-6 mb-3">
                <div
                  id="dropZone1"
                  className="drop-zone"
                  style={{ minHeight: '100px' }}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const item = e.dataTransfer.getData('text/plain');
                    e.target.appendChild(document.getElementById(`draggable${item}`)?.cloneNode(true));
                  }}
                >
                  <p>Drop Zone 1</p>
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <div
                  id="dropZone2"
                  className="drop-zone"
                  style={{ minHeight: '100px' }}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const item = e.dataTransfer.getData('text/plain');
                    e.target.appendChild(document.getElementById(`draggable${item}`)?.cloneNode(true));
                  }}
                >
                  <p>Drop Zone 2</p>
                </div>
              </div>
            </div>
            <div className="mt-3">
              <div
                id="draggable1"
                className="drag-item"
                draggable="true"
                onDragStart={(e) => e.dataTransfer.setData('text/plain', '1')}
              >
                Drag Me 1
              </div>
              <div
                id="draggable2"
                className="drag-item"
                draggable="true"
                onDragStart={(e) => e.dataTransfer.setData('text/plain', '2')}
              >
                Drag Me 2
              </div>
            </div>
          </div>

          <div className="alert alert-info">
            <h5>Testing Tips:</h5>
            <ul>
              <li>Use Actions class for drag and drop operations</li>
              <li>Locate both source and target elements</li>
              <li>Use dragAndDrop() method for simple scenarios</li>
              <li>Use clickAndHold(), moveToElement(), release() for complex scenarios</li>
              <li>Wait for elements to be visible before dragging</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default DragDrop;

