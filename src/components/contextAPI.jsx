import React, { createContext, useContext } from 'react'



const dataSendContextApi = createContext()
function ContextAPI() {
    const data = [
        {
            id: 1,
            name: "pappu1"
        },
        {
            id: 2,
            name: "pappu2"
        },
        {
            id: 3,
            name: "pappu3"
        }

    ]
    return (
        <div>
            <dataSendContextApi.Provider value={data}>
                <GrandParent />
                {/* //or we can directly write <Child/> if we want dont want to invoke grandparents */}

            </dataSendContextApi.Provider>


        </div>
    )
}

export default ContextAPI

function GrandParent() {
    return (
        <Parents />

    )
}
function Parents() {
    return (
        <Child />

    )
}
function Child() {

    const data = useContext(dataSendContextApi)
    return (
        < div >

            <h1>This data is directly coming from  child and the data is :</h1>
            {
                data.map((singleData) => (
                    <div key={singleData.id}>
                        <p>{singleData.id}</p>
                        <p>{singleData.name}</p>
                    </div>
                ))
            }

        </div >
    )
}
