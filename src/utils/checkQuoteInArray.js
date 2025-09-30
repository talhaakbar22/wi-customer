const checkIfQuoteIsInArray = (_id, array) => {
    for (let i = 0; i < array.length; i++) {
        if (array[i].id == _id)
            return true
    }
    // array.map(item => {
    //     if (item._id == _id)
    //         return true
    // })
}
export default checkIfQuoteIsInArray