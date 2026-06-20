import './App.css';
import NavBar from "./components/Navbar"
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import { Login } from './components/Login';
import { Register } from './components/Register';
import { Home } from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import ServiceWeb from './components/ServiceWeb';
import ServiceApp from './components/ServiceApp';

const menuItems = [
  { name: 'Home', link: '/' },
  { 
    name: 'Services', 
    link: '/services', 
    subMenu: [
      { name: 'Online Ordering', link: '/services/web' },
      { name: 'Instore Ordering', link: '/services/app' },
    ]
  },
  { name: 'About', link: '/about' },
  { name: 'Contact', link: '/contact' }
];


function App() {
  return (

    <div className="App">

        <Router>
          <NavBar menuItems={menuItems} />
          <Switch>
            <Route path="/login" exact component={Login} />
            <Route path="/register" exact component={Register} />
            <Route path="/services/web" exact component={ServiceWeb} />
            <Route path="/services/app" exact component={ServiceApp} />
            <Route path="/about" exact component={About} />
            <Route path="/contact" exact component={Contact} />
            <Route path="/" exact component={Home} />
          </Switch>
      </Router>
    
    </div>
  );
}

export default App;
