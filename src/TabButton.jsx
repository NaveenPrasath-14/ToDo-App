
function TabButton(props) {
    return (
        <>
            <button onClick={props.hclick}>
                {props.children}
            </button>
        </>
    );
}

export default TabButton;