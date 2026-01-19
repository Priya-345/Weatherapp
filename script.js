async function getData(e){


    e.target.innerText="Loading...";
    let textBoxElem=document.getElementById("textBox");
    let city=textBoxElem.value;
    if(city.trim()==""){
        alert("please enter city name");
        return;
    }
    let api=`https://api.weatherapi.com/v1/current.json?key=76a368caa21646d7b5740739251402&q=${city}`;
   
    try{
        let res=await axios.get(api);
        currentDetails(res.data);
    }
    catch(err){
        console.log(err);
        alert(err.response.data.error.message);
    }
   finally{
        e.target.innerText="Search";
    }
   
}


function currentDetails(d){
    console.log(d);
    let html=`
         <div class="col-6">
            <h1>${d.location.name}</h1>
            <h3>${d.current.condition.text}</h3>
            <h1>${d.current.temp_c} <sup>o</sup> C</h1>
        </div>
        <div class="col-6">
            <img src="${d.current.condition.icon}" alt="icon">
        </div>
    `


    document.getElementById("currentDetails").innerHTML=html;
}
