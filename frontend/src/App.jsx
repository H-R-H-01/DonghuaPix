import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [members, setMembers] = useState([]);
  const [filteredMembers, setfilteredMembers] = useState([]);
  const [menuStatus, setMenuStatus] = useState(false);
  const [memberInfo, setMemberInfo] = useState({"name":"", "clan": "", "currentlevel":"", "status":""});
  const [editId, setEditId] = useState(null);

  const getMembers = async () => {
    await axios.get('http://localhost:8000/btth').then((res)=>{
      setMembers(res.data);
      setfilteredMembers(res.data);
    })
  }
  useEffect(()=>{
    getMembers();
  }, []);

  //Search filters
  const handleSearch = (e) => {
    const searchValue = e.target.value.toLowerCase();

    setfilteredMembers(members.filter((member) =>
      member.name.toLowerCase().includes(searchValue) || 
        member.clan.toLowerCase().includes(searchValue) || 
        member.currentlevel.toLowerCase().includes(searchValue) || 
        member.status.toLowerCase().includes(searchValue)
    ))
  }

  //Delete function ||| check the membercard function for the functionality

  //Add New Member
  const handleAddMenu = () => {
    setMenuStatus(!menuStatus);
    setMemberInfo({"name":"", "clan": "", "currentlevel":"", "status":""});
    setEditId(null);
    getMembers();
  }

  const handleData = (e) => {
    setMemberInfo({...memberInfo, [e.target.name]: e.target.value});
  }

  const handleSubmit = async (e) =>{
      e.preventDefault();
      if(editId !== null){
        await axios.patch(`http://localhost:8000/btth/${editId}`, memberInfo).then((res)=>{
          console.log("Updated Member Info",res);
        });
      }
      else{
        await axios.post('http://localhost:8000/btth', memberInfo).then((res)=>{
          console.log("Added New Member",res);
        });
      }
      
      handleAddMenu(); // To close the Add Menu and display updated values.
  }

  //Update Member Info || Move to the MemberCard function for the functionality

  return(
    <div className='flex justify-center items-center flex-col'>
      <h1 className='mt-[5vh] text-2xl font-bold text-red-700'>DonghuaPix</h1>
      
      <div className='mt-[2vh] flex gap-2'>
        <input type="text" placeholder='Type to Search' 
          onChange={handleSearch}
          className='w-[20vw] px-2 py-1 border border-gray-950'/>

        <button 
          onClick={handleAddMenu}
          className='bg-amber-700 hover:bg-transparent border border-gray-950 hover:border-amber-600 w-40 p-0.5 px-2 rounded-md'>{ menuStatus == false ? "Add New Member" : "Close"}</button>
      </div>
      
      {
        // Add New Member Str
        menuStatus && (
          <div className='bg-gray-950 hover:bg-black hover:shadow-sm mt-[2vh] p-8 rounded-md border border-gray-800 shadow-2xs shadow-yellow-600 w-[90%] min-h-[10vh] flex items-center justify-between flex-col'>
            <h1 className='text-amber-500'>
              { editId!==null ? 'Update Member Info' : 'Add New Member'}
            </h1>
            
            <div className='flex gap-5 mt-[5vh] flex-wrap justify-center'>
              <div className='relative'>
                <label htmlFor="name" className='text-sm  absolute top-[-10px] bg-gray-950 px-1 ml-1'>Member Name</label>
                <input type="text" name="name" id="name"
                  value={memberInfo.name}
                  onChange={handleData}
                  className='w-[40vw] px-2 py-1 border border-white focus:outline-0'/>
                </div>

              <div className='relative'>
                <label htmlFor="clan" className='text-sm absolute top-[-10px] bg-gray-950 px-1 ml-1'>Member Clan</label>
                <input type="text" name="clan" id="clan"
                  value={memberInfo.clan}
                  onChange={handleData}
                  className='w-[40vw] px-2 py-1 border border-white focus:outline-0'/>
              </div>

              <div className='relative'>
                <label htmlFor="currentlevel" className='text-sm absolute top-[-10px] bg-gray-950 px-1 ml-1'>Current Strength</label>
                <input type="text" name="currentlevel" id="currentlevel"
                  value={memberInfo.currentlevel}
                  onChange={handleData}
                  className='w-[40vw] px-2 py-1 border border-white focus:outline-0'/>
              </div>

              <div className='relative'>
                <label htmlFor="status" className='text-sm absolute top-[-10px] bg-gray-950 px-1 ml-1'>Member Status</label>
              <input type="text" name="status" id="status"
                  value={memberInfo.status}
                  onChange={handleData}
                  className='w-[40vw] px-2 py-1 border border-white focus:outline-0'/>
              </div>

              <button 
                className='bg-yellow-600 hover:bg-transparent border border-gray-950 hover:border-yellow-400 p-0.5 px-2 rounded-md ml-auto mr-8'
                onClick={handleSubmit}>
                { editId !== null ? 'Update Info' : 'Add Member'}</button>
            </div>

          </div>
        )
      }

      <div className='mt-[2vh] flex flex-wrap justify-center items-center'>
        {
          // members.map((member, index) => {
            filteredMembers.map((member, index) => {
            return <MemberCard 
                      key={index} 
                      member={member} 
                      index={index} 
                      setMembers={setMembers} 
                      setfilteredMembers={setfilteredMembers} 
                      setMemberInfo={setMemberInfo} 
                      handleAddMenu={handleAddMenu}
                      setEditId={setEditId}/>
          })
        }
      </div>
    </div>
  )
}

const MemberCard = ({member, index, setMembers, setfilteredMembers, setEditId, setMemberInfo, handleAddMenu}) => {
  //Delete Functionality
  const handleDelete = async (id) => {

    const deleteConfirmation = window.confirm("Are you sure you want to delete this member?");

    if(deleteConfirmation){
      await axios.delete(`http://localhost:8000/btth/${id}`).then((res)=>{
        setMembers(res.data);
        setfilteredMembers(res.data);
      })
    }
  }

  //Update Member Infos
  const handleUpdates = async (member, index) => {
    handleAddMenu();
    setMemberInfo(member);
    setEditId(index);
  }
  return(
    <div className='bg-gray-950 hover:bg-black hover:shadow-sm m-2 rounded-md border border-gray-800 shadow-2xs shadow-red-800 w-[45vw] min-h-[15vh] flex items-center justify-between'>
      <div className='flex items-center gap-5'>
        <img alt='img' className='rounded-full m-2'/>
        <div>
          <h2 className='text-xl text-amber-300'>{member.name}</h2>
          <div className='flex gap-5'>
            <h3 className='text-md text-amber-400'>{member.currentlevel}</h3>
            <h3 className='text-md text-amber-500'>( {member.clan==="" ? "Unknown Clan" : member.clan} )</h3>
          </div>
          <h3 className='text-md text-amber-600'>{member.status}</h3>
        </div>
      </div>
        <div className='flex gap-2 p-2'>
          <button
            onClick={()=>handleUpdates(member, index)}
            className='bg-amber-700 hover:bg-transparent border border-gray-950 hover:border-amber-600 p-0.5 px-2 rounded-md'
            >Edit
          </button>
          
          <button 
            onClick={()=>{
              handleDelete(index)
              }}
            className='bg-red-700 hover:bg-transparent border border-gray-950 hover:border-red-600 p-0.5 px-2 rounded-md'
            >Delete
          </button>
        </div>
    </div>
  )
}

export default App