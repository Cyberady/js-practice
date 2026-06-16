function checkTemp(temp){
  if( temp >= 35 ){
    return `Hot`
  }else if( temp < 35 && temp >= 20 ){
    return `Normal`
  }else{
    return `Cold`
  }
}

console.log(checkTemp(34))