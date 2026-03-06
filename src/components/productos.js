import {Fragment,useEffect}  from 'react';
import {useSelector,useDispatch} from 'react-redux';
import {obtenerProductosAction} from './../action/productos';
import Producto from './producto';


const Productos = ({ className }) => {


    const dispatch = useDispatch();

      useEffect(()=>{
        const cargarProductos = ()=>dispatch(obtenerProductosAction());
        cargarProductos();
      },[]);

      const productos = useSelector(state=>state.productos.productos);




    return (

     
     <Fragment>
      <h2 className="text-center my-5">Listado de productos</h2>

      <table className="table table-striped">
      <thead className="bg-primary table-dark">
        <tr>
          <th scope="col">Nombre</th>
          <th scope="col">Precio</th>
          <th scope="col">Acciones</th>
        </tr>

       </thead>
       <tbody>

       {
        productos.map(producto => (<Producto key={producto.id} producto={producto} />))
       }
         
       </tbody>
      </table> 
   
      </Fragment>  
      
    );
};
 

export default Productos;
