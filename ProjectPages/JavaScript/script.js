

class topBar extends HTMLElement {

    connectedCallback() {
        const topbarHtml = `   
        <div id = "topBar">
            <div id = "topLeft">
                <h1  id = "top">
                    <a id = "mainLink" href="../index.html">John A Bombardiere Portfolio</a>
                </h1>

            </div>

            <div id = "topRight">

                <a class = "topURL" id = "smallLink" href="../index.html">Home</a>
                <a class = "topURL" href="../Projects.html">Projects</a>
                <a class = "topURL" href="../About.html">About</a>
                <a class = "topURL" href="../Contact.html">Contact</a>

            </div>    
        </div>

        `
        this.innerHTML = topbarHtml;
    }
}
customElements.define('top-bar', topBar);
