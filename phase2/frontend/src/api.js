export async function api(path, body, method='POST'){
  const response=await fetch('/api/'+path,body ? {method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)} : {});
  const data=await response.json().catch(()=>null);
  if(!response.ok || !data) throw Error(data?.error || 'Service unavailable. Check the API server.');
  return data;
}
