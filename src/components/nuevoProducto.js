import {useState}  from 'react';
import {useDispatch,useSelector} from 'react-redux';

import {crearNuevoProductoAction} from './../action/productos';
 
const NuevoProducto = ({ history }) => {

  const  [nombre,setNombre] = useState('');
  const [precio,setPrecio] = useState(0);

  const dispatch = useDispatch();

  const cargando =useSelector(state=>state.productos.loading);
  const error =useSelector(state=>state.productos.error);


  const leerPrecio=(e)=>{

    const number = e.target.value

    if(number>0 && number<99999999)
      setPrecio(Number(number));

  }

  const agregarProducto = (producto)=>dispatch(crearNuevoProductoAction(producto))
  const submit = (e)=>{
    e.preventDefault()



    if(nombre.trim()==='' || precio<1){
      return;
    }

  agregarProducto({
    nombre,
    precio
  });

  history.push('');
  
  }
    return (
        
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
 
            <div className="card-body">
             <h2 className="text-center mb04 font-weight-bold">Agregar nuevo producto</h2>
              <form >
              <div className="form-group">
                <label>Nombre producto</label>
                  <input   value={nombre}  onChange={e=> setNombre(e.target.value)} type="text" className="form-control" placeholder="Nombre producto" name="nombre"/>
               </div>

              <div className="form-group">
                <label>Precio producto</label>
                  <input type="text" value={precio}  onChange={leerPrecio} className="form-control" placeholder="Precio producto" name="precio"/>
               </div>


               <button onClick={submit} className="btn btn-primary d-block text-uppercase font-weight-bold ">Agregar nuevo</button>

              </form>
              {cargando ?  (<p>Cargando</p>):null}
              {error ? (<p className="alert alert-danger p-2">hubo un error</p>) : null}


</div>
           </div>
        </div>
      </div>
    );
};

 

export default NuevoProducto;
