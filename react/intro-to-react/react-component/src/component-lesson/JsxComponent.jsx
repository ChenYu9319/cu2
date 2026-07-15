function JsxComponent(){
    // This is an example of a JSX Component
    const element = <h1>This is a JSX Component</h1>
    const anotherElement = <p>This is a JSX Component</p>
    // This will give you [object Object][oject Oject]
    // const combinendElement = element + anotherElement
    
    // This is how you actually do it
    const combinendElement = (
        <>
        {element}
        {anotherElement}
        </>
    )

    // You just return the JSX Component to render it
    return combinendElement

    // Question: Can you write another component, combine it with the 'element' component, and the render it ?
}

export default JsxComponent