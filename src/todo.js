import { useState } from "react"
import "./style.css"
function Todo()
{
    let [tid1,incid]=useState(2)
    let [todo,update]=useState([
        {
            "todovalue":"i want to learn java",
            "tid":1
        }

    ])
    function Addme()
    { 
       let info=document.getElementById("data").value 
       update([
        ...todo,
        {
            "todovalue":info,
            "tid":tid1
        }
       ])
       incid(++tid1)
       
    }
    function Del(delval)
    {
      let updatevalue= todo.filter((e)=>
    {
        return e.tid!==delval
    })
    update(updatevalue)
    }
   
    return(
        <div>
            <div id="search">
                 <input type="text" class="form-control" id="data" placeholder="Create your todo"></input>
                 <button className="btn btn-primary"onClick={()=>{Addme()}}>Add me</button>
            </div>
            <ul class="list-group">
                {
                    todo.map((e)=>
                    {
                        return(
                            <li class="list-group-item">
                                <p>{e.todovalue}</p>
                                <button className="btn btn-danger"onClick={()=>{Del(e.tid)}}>cancle</button>
                            </li>
                        )
                    })
                }
  
           </ul>
        </div>
    )
}
export default Todo