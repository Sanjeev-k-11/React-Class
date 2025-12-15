
const tvcom={
    brand:"samsung",
    size:32,
    price:32000
}

function TvComponent(){
    return(
        <div>
            <h1>this is the brand {tvcom.brand}</h1>
            <h1>size is {tvcom.size}</h1>
            <h1>price is {tvcom.price}</h1>

        </div>
    )
}

export default TvComponent;