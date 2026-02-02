// const header1=document.createElement('h1');
// header1.textContent="Hello How Are You";
// header1.style.fontSize="30px";
// header1.style.backgroundColor="blue";
// header1.style.color="white";
// const header2=document.createElement('h2');
// header2.textContent="I Am Good";
// header2.style.fontSize="25px";
// header2.style.backgroundColor="black";
// header2.style.color="white";




// const root=document.getElementById("root");
// root.append(header1);
// root.append(header2);
const react={
    createElement:function(tagname,styles,text){
        const element=document.createElement(tagname);
        console.log(element);
        if(typeof text==='object'){

            
            console.log(text);
            for(let li in text){
                element.append(text[li]);
            }
            
        }
        else{
           element.textContent=text;
           for(let key in styles){
            element.style[key]=styles[key];
           }
        }
        return element;
    }
}
const reactdom={
    rander:function(root,child){
        root.append(child);
    }
}


// const header1=react.createElement("h1",{fontSize:"30px",backgroundColor:"blue",color:"white"},"Hello How Are You");
// const header2=react.createElement("h2",{fontSize:"20px",backgroundColor:"black",color:"white"},"I Am Good");
//const root=document.getElementById("root");
// root.append(header1);
// root.append(header2);

// reactdom.rander(document.getElementById("root"),header1);
// reactdom.rander(document.getElementById("root"),header2);
// const item1=react.createElement("li",{},"Html");
// //console.log(item1);
// const item2=react.createElement("li",{},"Css");
// const item3=react.createElement("li",{},"Js");
// const list=react.createElement("ol",{},[item1,item2,item3]);
// console.log(list);
// reactdom.rander(document.getElementById("root"),list)



const list=react.createElement("ol",{},[item1,item2,item3]);

