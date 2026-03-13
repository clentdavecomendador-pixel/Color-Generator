export async function getApi () {
   const res = await fetch("http://colormind.io/api/", {
       method: "POST", 
    body: JSON.stringify({
      model: "default"
     })
  });
  const data = await res.json();
   console.log(data);
   return data;
}