// const elment=React.createElement("h1",{},"Hello How Are You");
// //console.log(elment);
// //const root=document.getElementById("root");
// //console.log(root);
// //ReactDOM.render(elment,root);


// const reactroot=ReactDOM.createRoot(document.getElementById("root"));
// ReactDOM.render(reactroot);


const element = React.createElement("h1", {}, "Hello How Are You");

const reactRoot = ReactDOM.createRoot(
  document.getElementById("root")
);

reactRoot.render(element);
