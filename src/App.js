import './App.css';
import UserForm from './components/Forms/UserForm';
import SearchList from './components/LiveSearch/SearchList';
import MultiProgressBar from './components/Progress/MultiProgressBar';
import TodoApp from './components/TodoList App/TodoApp';

function App() {
  return (
    <div>
    <div className="App">
      <TodoApp/>
      <UserForm/>
      
    </div>
    <div className='second-part'>
<MultiProgressBar/>
<SearchList/>
    </div>
    </div>
   
  );
}

export default App;
