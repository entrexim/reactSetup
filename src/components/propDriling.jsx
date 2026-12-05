import React from 'react'

function PropDrilling() {
    const data = [
        {
            id:1,
            name:"dawlu1"
        },
        {
            id: 2,
            name: "dawlu2"
        },
        {
            id: 3,
            name: "dawlu3"
        }

    ]
  return (
    <GrandParent data = {data}/>
  )
}

export default PropDrilling

function GrandParent({data}){
    return(
        <Parents data={data}/>

    )
}
function Parents({data}) {
    return (
        <Child data= {data}/>
        
    )
}
function Child({data}) {
    return (
        <div>
            <h1>This data is coming from propdrilling - grandparents - parents - then finally child and the data is :</h1>
            {
                data.map((singleData)=>(
                    <div key={singleData.id}>
                        <p>{singleData.id}</p>
                        <p>{singleData.name}</p>
                    </div>
                ))
            }

        </div>
    )
}
