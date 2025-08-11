const getCines = async() => {
    const data = await fetch(`https://oaemdl.es/cinestar_sweb_php/cines`)
    const result = document.getElementById("")

    if(data.status === 200){
        const cines = await data.json()
        let html = ``
        cines.data.array.forEach(cine => {
            html +=`
            	   	<div>
       				   	<h4>Excelsior</h4><br/>
                		<span>Jirón de la Unión 780 - Lima<br/><br/>Teléfono: 714-1865 anexo 865</span>
                	</div>
            `
        });
        document.getElementById('resultado').innerHTML = html;
    }

}

getCines()


