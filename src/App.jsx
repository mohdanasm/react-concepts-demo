import { useState } from 'react';
import { CORE_CONCEPTS } from './data.js';
import Header from './components/Header/Header.jsx';
import CoreConcept from './components/CoreConcept.jsx';
import TabButton from './components/TabButton.jsx';
import { EXAMPLES } from './data.js'
function App() {

  const [selectedButton, setSelectBtn] = useState()
  function handleSelect(button) {
    setSelectBtn(button)
  }
  let tabContent = (<p>Please select a Component</p>);
  if (selectedButton) {
    tabContent = (<div id="tab-content">
      <h3>{EXAMPLES[selectedButton].title}</h3>
      <p>{EXAMPLES[selectedButton].description}</p>
      <pre>
        <code>
          {EXAMPLES[selectedButton].code}
        </code>
      </pre>
    </div>)
  }

  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>Core Concepts</h2>
          <ul>
            
            {CORE_CONCEPTS.map((concept,title)=><CoreConcept key={title}{...concept} />)}

          
          </ul>
        </section>
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            <TabButton isSelected={selectedButton === 'components'} onSelect={() => handleSelect("components")}>Components</TabButton>
            <TabButton isSelected={selectedButton === 'jsx'} onSelect={() => handleSelect("jsx")}>JSX</TabButton>
            <TabButton isSelected={selectedButton === 'props'} onSelect={() => handleSelect("props")}>Props</TabButton>
            <TabButton isSelected={selectedButton === 'state'} onSelect={() => handleSelect("state")}>State</TabButton>
          </menu>
          {tabContent}

        </section>
        <h2>Time to get started!</h2>
      </main>
    </div>
  );
}

export default App;
