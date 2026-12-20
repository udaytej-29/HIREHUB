const API=window.HIREHUB_API_URL;
const Api={
  token(){return localStorage.getItem("hirehub_token")},
  async request(path,options={}){
    const headers={...(options.headers||{})};
    if(!(options.body instanceof FormData))headers["Content-Type"]="application/json";
    if(this.token())headers.Authorization=`Bearer ${this.token()}`;
    const response=await fetch(`${API}${path}`,{...options,headers});
    const data=await response.json().catch(()=>({message:"Unexpected server response"}));
    if(!response.ok)throw new Error(data.message||data.errors?.[0]?.msg||"Request failed");
    return data;
  },
  get(path){return this.request(path)},
  post(path,body){return this.request(path,{method:"POST",body:body instanceof FormData?body:JSON.stringify(body)})},
  put(path,body){return this.request(path,{method:"PUT",body:JSON.stringify(body)})},
  patch(path,body){return this.request(path,{method:"PATCH",body:JSON.stringify(body)})},
  delete(path){return this.request(path,{method:"DELETE"})}
};
window.Api=Api;
