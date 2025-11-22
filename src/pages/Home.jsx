import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Home = () => {
  const exercises = [
    {
      id: 'input',
      title: 'Input Fields',
      description: 'Practice with different types of input fields',
      icon: '✏️',
      path: '/exercises/input'
    },
    {
      id: 'button',
      title: 'Buttons',
      description: 'Interact with various button types',
      icon: '▶️',
      path: '/exercises/button'
    },
    {
      id: 'radio',
      title: 'Radio Buttons',
      description: 'Work with radio button groups',
      icon: '⭕',
      path: '/exercises/radio'
    },
    {
      id: 'dropdown',
      title: 'Dropdown',
      description: 'Handle single and multi-select dropdowns',
      icon: '📋',
      path: '/exercises/dropdown'
    },
    {
      id: 'window',
      title: 'Window Handling',
      description: 'Switch between windows and tabs',
      icon: '🪟',
      path: '/exercises/window'
    },
    {
      id: 'alert',
      title: 'Alerts',
      description: 'Handle different types of alerts and dialogs',
      icon: '⚠️',
      path: '/exercises/alert'
    },
    {
      id: 'frame',
      title: 'Frames',
      description: 'Work with iframes and nested frames',
      icon: '🖼️',
      path: '/exercises/frame'
    },
    {
      id: 'dragdrop',
      title: 'Drag & Drop',
      description: 'Drag elements to drop zones',
      icon: '🖱️',
      path: '/exercises/dragdrop'
    },
    {
      id: 'slider',
      title: 'Slider',
      description: 'Interact with range sliders',
      icon: '🎚️',
      path: '/exercises/slider'
    },
    {
      id: 'table',
      title: 'Tables',
      description: 'Work with simple and complex tables',
      icon: '📊',
      path: '/exercises/table'
    },
    {
      id: 'form',
      title: 'Forms',
      description: 'Complete form handling scenarios',
      icon: '📝',
      path: '/exercises/form'
    },
    {
      id: 'calendar',
      title: 'Calendar',
      description: 'Date and time picker interactions',
      icon: '📅',
      path: '/exercises/calendar'
    },
    {
      id: 'fileupload',
      title: 'File Upload',
      description: 'Handle file upload scenarios',
      icon: '📁',
      path: '/exercises/fileupload'
    }
  ];

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <div className="text-center mb-5">
          <h1 className="display-4">QA Automation Workspace</h1>
          <p className="lead">Master automation testing from basic to advanced</p>
        </div>
        <div className="row g-4">
          {exercises.map((exercise) => (
            <div key={exercise.id} className="col-12 col-md-6 col-lg-4">
              <Link to={exercise.path} className="text-decoration-none">
                <div className="card h-100 shadow-sm exercise-card">
                  <div className="card-body text-center">
                    <div className="display-1 mb-3">{exercise.icon}</div>
                    <h5 className="card-title">{exercise.title}</h5>
                    <p className="card-text text-muted">{exercise.description}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;

