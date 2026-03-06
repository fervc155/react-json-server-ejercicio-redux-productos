import {Link,useHistory} from 'react-router-dom';
import {eliminarProductoAction,setProducto} from './../action/productos';
import {useSelector,useDispatch} from 'react-redux';
import Swal from 'sweetalert2';
const Producto = ({ producto }) => {

  const history = useHistory();

  const dispatch = useDispatch();
   const eliminarProducto = (id)=>dispatch(eliminarProductoAction(id));

  

   const editarProducto=()=>{
      dispatch(setProducto(producto));

 
      history.push(`/productos/editar/${producto.id}`);
   }
 

return (
  <tr>
  <td>{producto.nombre}</td>
  <td>{producto.precio}</td>
  <td><button  onClick={editarProducto} className="btn btn-primary mr-2">Editar</button>
  <button type="button" onClick={()=>eliminarProducto(producto.id)} className="btn btn-danger">Eliminar</button>

  </td>
  </tr>  
  );
};


export default Producto;
