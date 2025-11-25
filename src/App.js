//import logo from './logo.svg';
//import './App.css';

import Hello from './component/Hello';
import styles from './App.module.css';
import Name_hook from './component/Name_hook';

//Case 1
export default function App() {
  return (
    <div className={styles.App}>

      <p>Name_hook</p>
      <Name_hook age={10}/> 
      <Name_hook age={20}/> 
      <Name_hook age={30}/> 
      <p>Hello</p>
      <Hello/>
      <Hello/>
      <Hello/>

    </div>
  );
  //<div className={styles.box}>App</div>
}


//Case 2
/*
const App = () => {
  return (
    <div className="App">
    <p>Hello</p>
    </div>
  );
}

export default App;
*/


//Case 3
/*
function App() {
  return (
    <div className="App">
      <p>Hello</p>
    </div>
  );
}

export default App;
*/