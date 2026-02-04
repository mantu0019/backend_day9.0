import axios from "axios";
import React, { useEffect, useState } from "react";

const App = () => {
  const [card, setCard] = useState([]);

  
  function getCard(){
  axios.get("https://backend-day9-0.onrender.com/api/card")
  .then((res)=>{
    setCard(res.data.card)
  }).catch(err=>{
    console.log("some error",err)
  })
   }


   useEffect(()=>{
    getCard()
   },[])

 const formHandling = (e)=>{
  e.preventDefault()
 
  const {name,age,gender,city,profession,img} =e.target.elements
  
  if (
    name.value.trim() === "" ||
    age.value.trim() === "" ||
    gender.value.trim() === "" ||
    city.value.trim() === "" ||
    profession.value.trim() === "" ||
    img.value.trim() === ""
  ){
    alert("Please fill all inputs");
    return;
  }
      
 
  axios.post("https://backend-day9-0.onrender.com/api/card",{
       name: name.value,
       age: age.value,
       gender: gender.value,
       city: city.value, 
       profession: profession.value,
       img: img.value
      
  }).then((res)=>{
    getCard() 
  }).catch((err)=>{
    console.log("some error",err)
  })
 
  name.value = ""
  age.value=""
  img.value = ""
  gender.value = ""
  city.value=""
  profession.value=""
 

 }

 function deleteCard(cardId){
      axios.delete("http://localhost:3000/api/card/"+cardId)
      .then(res=>{
        getCard()
      })
 }


function updateHandling(updateId){
  const newName = prompt("enter your name")
     if (!newName || newName.trim() === "") {
    alert("fill input ❌");
    return;
  }
      
  console.log(updateId)
  axios.patch("https://backend-day9-0.onrender.com/api/card/"+updateId,
  {name:newName}
)
.then((res)=>{
  getCard();

})
 

}


 

 
return <div>
   
    <form 
     onSubmit={(e)=>{
       formHandling(e)
       }}
    
    >
  <input type="text" name="img" placeholder="Enter your img link" />
   
  <input type="text" name="name" placeholder="Name" />
  <input type="text" name="age" placeholder="Age" />
  <input type="text" name="gender" placeholder="Gender" />
  <input type="text" name="city" placeholder="City" />
  <input type="text" name="profession" placeholder="Profession" />
 
<button type="submit">
    Create Card
</button>
  
 
    </form>

 
       <div className="cards">
        
          {
            card.map((elem,idx)=>{
              return <div
               key={idx}
              className="card">
                  <div className="img">
                      <div><img src={elem.img} alt="" /></div>
                  </div>
                      <div className="all-item">
                      <div>{elem.name}</div>
                      <div>Age : {elem.age}</div>
                      <div>Gender : {elem.gender}</div>
                      <div>City : {elem.city}</div>
                      <div>{elem.profession}</div>
                      <div className="delete-update"> 
                      <button 
                       onClick={()=>{
                         deleteCard(elem._id)
                       }}
                         
                      className="Delete">Delete</button>
                     <button 
                     id="update"
                      onClick={()=>{
                         updateHandling(elem._id)
                      }}>
                     Update
                     </button>
                       
                       
                       
                       
                       
                       
                       
                     
                       </div>

                    </div>
                    
                </div>
            })


          }
        
       </div>




       </div>;
 
};  
export default App;
