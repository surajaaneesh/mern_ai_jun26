//Closure
/*function counter()
{
    let count =0;
     return function()
      {
        count++
        return count;
      };
}

const c = counter();
console.log(c())
console.log(c())
*/
function outer()
{

   let fact =0;
     function inner(n)
     {
       fact ++
        if(n===1) return 1

        return n*inner(n-1);
       
     }
     return inner
     
}

const out = outer()
 
console.log(out(5))


