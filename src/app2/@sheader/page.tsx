const getData = async () => {
   return new Promise(resolve => {
    setTimeout(() => {
        resolve('data')
    }, 3000)
   })
}
const Header = async () => {
    const data = await getData()
    console.log("data", data)
    return <div>sheader</div>
}
export default Header