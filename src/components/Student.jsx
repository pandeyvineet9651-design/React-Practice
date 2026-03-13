function Student({ props }){
    return (
        <div>
            <h2>Welcome Componenets</h2>
            <h3> { props.name }</h3>
            <h3> { props.course }</h3>
            <h3> { props.Rollnu }</h3>
            <p>This is our first</p>
            
        </div>
    )
}
export default Student