import {useState}  from 'react';
import {actualizarProductoAction} from './../action/productos';
import {useSelector,useDispatch} from 'react-redux';

const EditarProducto = ({ history }) => {

    const dispatch = useDispatch();
    const producto = useSelector(state=>state.productos.producto);

    const [getProducto,setProducto] = useState(producto);

    const leerDatos = (e)=>{
      e.preventDefault();

      if(e.target.name=='precio'){
        if(!(e.target.value>0 && e.target.value<99999999) )
          return;
      }

      setProducto({
        ...getProducto,
        [e.target.name]:e.target.value
      });

 
    }

    const submit = ()=>{

      if(getProducto.nombre.trim()=='' || getProducto.precio.trim()=='')
        return;
      dispatch(actualizarProductoAction(getProducto));

      history.push('/');

    }

    return (
        
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-body">
             <h2 className="text-center mb04 font-weight-bold">Editar producto</h2>
              <form >
              <div className="form-group">
                <label>Nombre producto</label>
                  <input type="text" onChange={leerDatos}  value={getProducto.nombre} className="form-control" placeholder="Nombre producto" name="nombre"/>
               </div>

              <div className="form-group">
                <label>Precio producto</label>
                  <input type="text" onChange={leerDatos} value={getProducto.precio}  className="form-control" placeholder="Precio producto" name="precio"/>
               </div>


               <button onClick={submit} type="button" className="btn btn-primary d-block text-uppercase font-weight-bold ">Guardar cambios</button>

              </form>
</div>
           </div>
        </div>
      </div>
    );
};

 

export default EditarProducto;
