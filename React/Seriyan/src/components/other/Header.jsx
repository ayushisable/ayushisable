import React ,{useState}from 'react';
import { setLocalStorage } from '../../utils/localStorage';
function Header(props) {


const name =  props.data.firstname

// const [username, setUsername] = useState('')

// if(!data){
//   setUsername('Admin')
// } else{
//   setUsername(data.firstname)
// }

const logOutUser = () =>{
  localStorage.setItem('loggedInUser','')
  props.changeUser('')
  //window.location.reload()
}

    return ( 
        <div className='flex items-end justify-between'>

          <h1 className='text-2xl font-medium'> Hello <br/> <span className='text-3xl font-semibold'>{name}👋</span> </h1>
          <button
          onClick={logOutUser}
          className='bg-red-500 text-white px-5 py-2 rounded-xl font-medium'>Log out</button>
        </div>
     );
}

export default Header;