import Card from "./Card"
import "../App.css"
function Panel({onUpdate, urls}){
    
    
    return (
        <>
        <div className="PanelStyle">
            {urls.map((url,index) => <Card url={url} title={url} onSelect={()=>onUpdate(index)}/>)}
        </div>
        </>
        )
}

export default Panel