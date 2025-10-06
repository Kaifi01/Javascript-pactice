// //dummy data
// const posts=[
//     {
//         title:"this is title1",
//         body: "this is body1"
//     },   {
//         title:"this is title2",
//         body: "this is body2"
//     },   {
//         title:"this is title3",
//         body: "this is body3"
//     },
//      {
//         title:"this is title4",
//         body: "this is body4"
//     },
//      {
//         title:"this is title5",
//         body: "this is body5"
//     },   {
//         title:"this is title6",
//         body: "this is body6"
//     },   {
//         title:"this is title7",
//         body: "this is body7"
//     },
//      {
//         title:"this is title8",
//         body: "this is body8"
//     }
// ]

//<div class="posts">
  //  <div class="post">
    //    <h4 class="post-title">Post title 1</h4>
      //  <p class="post-body">Post description 1</p>
   // </div>
 // </div>
//fetch data
const fetchdata= async (config)=>{
    try {
         const res=await axios(config);
    return  res.data;
        
    } catch (error) {
        throw new Error("data is not fetched");
        
    }
   
    
}
 fetchdata("https://jsonplaceholder.typicode.com/posts")
//Selection
const postsElement=document.querySelector(".posts");
const loadAlldata= async ()=>{
    const posts = await fetchdata("https://jsonplaceholder.typicode.com/posts");
posts.map((posts)=>{
    const postElement=document.createElement("div");
    postElement.classList.add("post");
    postElement.innerHTML=`
     <h4 class="post-title">${posts.title}</h4>
      <p class="post-body">${posts.body}</p>
    
    `   
    postsElement.appendChild(postElement)
})
}
loadAlldata()