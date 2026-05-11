import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from './component/NavBar';
import { Banner } from './component/Banner';
import Skill from './component/Skill'
import { Projects } from './component/Projects';
import { Contacts } from './component/contacts';
import { Newsletter } from './component/newsletter';
import { Footer } from './component/Footer';
function App() {
  return (
    <div className="App">
      <NavBar />
      <Banner />
      <Skill />
      <Projects/>
      <Contacts/>
      <Newsletter/>
      <Footer/>

    </div>
  );
}

export default App;
