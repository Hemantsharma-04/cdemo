import { useState } from "react"

export default function Home(){
    let [status,setStatus]=useState(false)
    return(
        <>
        <h1>StayFinder</h1>
        <h2>
            Here you will find all the hotels according to your convenince
        </h2>
        <div>
            <input type="text" placeholder="Enter Your Location"/>
            <div>
                <label htmlFor="">Check In Date</label>
                <input type="date"/>
            </div>
            <div>
                <label htmlFor="">Check Out Date</label>
                <input type="date"/>

            </div>
            <div>
                <div style={{
                    width:"200px",
                    height:"20px",
                    border:"2px solid white",
                    padding:"10px",
                    margin:"auto"
                }}>
                    onclick={()=>{
                        setStatus(!status)
                    }}
                    
                     status && <div style={{
                        position:"relative",
                        top:"0px",
                        left:"230px",
                        backgroundColor:"black",
                        padding:"10px 5px"
                     }}>
                        <div style={{display:"flex",
                            justifyContent:"space-between"
                        }}>
                            <div>Adults</div>
                            <div>
                                <button>-</button>
                                <span>1</span>
                                <button>+</button>
                            </div>
                        </div>
                     </div>
                      <div  style={{
                        position:"relative",
                        top:"0px",
                        left:"230px",
                        backgroundColor:"black",
                        padding:"10px 5px"}}>

                        <div style={{display:"flex",
                            justifyContent:"space-between",
                            
                        }}>
                            <div>Children</div>
                            <div>
                                <button>-</button>
                                <span>1</span>
                                <button>+</button>
                            </div>
                        </div>
                     </div>
                     <div  style={{
                        position:"relative",
                        top:"0px",
                        left:"230px",
                        backgroundColor:"black",
                        padding:"10px 5px"}}>
                        <div style={{display:"flex",
                        justifyContent:"space-between"

                        }}>
                            <div>Rooms</div>
                            <div>
                                <button>-</button>
                                <span>1</span>
                                <button>+</button>
                            </div>
                             </div>
                     
                    
                     </div>
                    
                
                     </div>
                    
                  </div>
                 <button>Search</button>
                 </div>

                 
                
        
        </>
    )



}
