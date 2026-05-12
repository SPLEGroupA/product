
import React from 'react';
import { Link } from "react-router";
import { useNavigate, useSearchParams } from "react-router"
import { useAuth } from '@/commons/auth';
import { Controller, useForm } from "react-hook-form";
import {
  Button,
  Form,
  InputField,
  SelectionField,
  MultiSelectionField,
  VisualizationAttr,
  Spinner,
  Modal,
} from "@/commons/components";
import {
  ALLOWED_PERMISSIONS,
  findAllowedPermission,
} from "@/commons/constants/allowedPermission";
import cleanFormData from "@/commons/utils/cleanFormData";
import { notifyError, notifySuccess } from "@/commons/utils/toaster";
import getPreOrderData from '../services/getPreOrderData'

import deletePreOrder from '../services/deletePreOrder'
import updatePreOrder from '../services/updatePreOrder'
import * as Layouts from "@/commons/layouts";	
const PreOrderTable = ({ listPreOrder,
		 
		 

	}) => {
  const { checkPermission } = useAuth();
  const navigate = useNavigate();
  const [selectedUpdatePreOrder, setSelectedUpdatePreOrder] = React.useState(null);
  const [selectedKonfirmasiHapusPreOrder, setSelectedKonfirmasiHapusPreOrder] = React.useState(null);
  const [showModalUpdatePreOrder, setShowModalUpdatePreOrder] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [preOrderData, setPreOrderData] = React.useState()
  const formatCurrency = (amount) => {
  	return new Intl.NumberFormat("id-ID", {
  	style: "currency",
  	currency: "IDR",
  	}).format(amount);
  };
  const { 
    control, 
    handleSubmit,
    reset
  } = useForm({ defaultValues: preOrderData })
  
  
  
  
  
  
  
  
  const submit = (data) => {
    const cleanData = cleanFormData(data)
    updatePreOrder({
      ...cleanData,
      id_preorder: selectedUpdatePreOrder?.id_preorder,
    })
    .then(({ data: { data } }) => {
     navigate(`/preorder`)
  	notifySuccess(`Update PreOrder berhasil!`);
  	setShowModalUpdatePreOrder(false)
  	setTimeout(() => {
        window.location.reload();
      }, 500);
    })
    .catch((error) => {
      console.error(error);
          notifyError(error);
    });
  }
  
  React.useEffect(() => {
  if( showModalUpdatePreOrder && selectedUpdatePreOrder){
  	const fetchData = async () => {
  		try {
  			setIsLoading(prev => ({...prev, updatePreOrder: true}))
  			const { data: preOrderData } = await getPreOrderData({ 
  id_preorder :  selectedUpdatePreOrder?.id_preorder
  })
  			setPreOrderData(preOrderData.data)
  				reset(preOrderData.data)
  		} finally {
  			setIsLoading(prev => ({...prev, updatePreOrder: false}))
  		}
  	}
  	fetchData();
  }
  }, [showModalUpdatePreOrder,selectedUpdatePreOrder]);
  const [showModalKonfirmasiHapusPreOrder, setShowModalKonfirmasiHapusPreOrder] = React.useState(false);
  
  const hapus = async (selectedKonfirmasiHapusPreOrder) => {
      await deletePreOrder({
        id_preorder: selectedKonfirmasiHapusPreOrder.id_preorder,
      });
  		window.location.reload()
    }
  
  return (
  <>
    <Layouts.ListComponentTableLayout
  	  items={[listPreOrder]}
  	  itemsAttrs={[
          {
            id: "idPreOrder",
            condition: "",
            label: "Id PreOrder",
            featureName: "id_preorder",
            editable: false
          }
  ,        {
            id: "tanggalRilis",
            condition: "",
            label: "Tanggal Rilis",
            featureName: "tanggal_rilis",
            editable: false
          }
  ,        {
            id: "status",
            condition: "",
            label: "Status",
            featureName: "status",
            editable: false
          }
  ]}
        itemsEvents={(preOrderItem) => [
          <Link to=''>
            <Button
              id="_TKA_PO_TBL_lst_upd"
              size="sm"
              variant=
                          "secondary"
              onClick={() => {
                setSelectedUpdatePreOrder(preOrderItem);
                setShowModalUpdatePreOrder(true);
              }}
            >
              Update
            </Button>
          </Link>
  ,
          <Link to=''>
    <Button
      id="_TKA_PO_TBL_lst_del"
      size="sm"
      variant=
                  "secondary"
      onClick={() => {
        setSelectedKonfirmasiHapusPreOrder(preOrderItem);
        setShowModalKonfirmasiHapusPreOrder(true);
      }}
    >
      Delete
    </Button>
  </Link>
        ]}
  	/>
  		<Modal
  		isShow={showModalUpdatePreOrder}
  		title={"Update PreOrder"}
  		>
  		{ 
  		    isLoading.updatePreOrder  ? (
  		    <div className="flex justify-center items-center h-full">
  		      <Spinner />
  		    </div>
  		  ) : (
  		 	 <>
  			  {preOrderData && (
  				 <div className="grid grid-cols-1  gap-6">
  				  <Layouts.FormModalLayout
  					  onSubmit={handleSubmit(submit)}
  				
  				    vas={[
  					  ]}
  				
  					  formFields={[
  					    
  					          <Controller
  					            key="tanggal_rilis"
  					            name="tanggal_rilis"
  					            control={control}
  					            render={({ field, fieldState }) => (
  					            <InputField
  					              label="Tanggal Rilis"
  					              placeholder="Masukkan tanggal rilis"
  					              defaultValue={preOrderData.tanggal_rilis}
  					              fieldState={fieldState}
  					              {...field}
  					              isRequired={false}
  					            />
  					            )}
  					          />
  					    
  				,
  					    
  				      <Controller
  				        key="status"
  				        name="status"
  				        control={control}
  				        render={({ field, fieldState }) => (
  				        <InputField
  				          label="Status"
  				          placeholder="Masukkan status"
  				          defaultValue={preOrderData.status}
  				          fieldState={fieldState}
  				          {...field}
  				          isRequired={false}
  				        />
  				        )}
  				      />
  				
  				,
  					    
  				      <Controller
  				        key="tanggal_rilis"
  				        name="tanggal_rilis"
  				        control={control}
  				        render={({ field, fieldState }) => (
  				        <InputField
  				          label="Tanggal Rilis"
  				          placeholder="Masukkan tanggal rilis"
  				          defaultValue={preOrderData.tanggal_rilis}
  				          fieldState={fieldState}
  				          {...field}
  				          isRequired={false}
  				        />
  				        )}
  				      />
  				
  				,
  					    
  				      <Controller
  				        key="status"
  				        name="status"
  				        control={control}
  				        render={({ field, fieldState }) => (
  				        <InputField
  				          label="Status"
  				          placeholder="Masukkan status"
  				          defaultValue={preOrderData.status}
  				          fieldState={fieldState}
  				          {...field}
  				          isRequired={false}
  				        />
  				        )}
  				      />
  				
  					  ,
  				
  					  ]}
  				
  					  itemsEvents={[
  					    <Button id="_TKA_PO_TBL_uf_s" key="Submit" type="submit" variant="primary">Submit</Button>
  				,
  					  <Link className={`w-full`}  to=''><Button id="batal" className={`w-full`} variant="tertiary" onClick={() => setShowModalUpdatePreOrder(false)}>Batal</Button></Link>
  				    ]}
  				  />
  		    	</div>
  				)}
  			 </>
  		  )
  		}
  		
  		
  		</Modal>,
  		<Modal
  		isShow={showModalKonfirmasiHapusPreOrder}
  		title={"Konfirmasi Hapus PreOrder"}
  		text={"Are you sure want to proceed?"}
  		>
  		
  				<Link to=''><Button id="batal" className={`w-full`} variant="tertiary" onClick={() => setShowModalKonfirmasiHapusPreOrder(false)}>Batal</Button></Link>
  		
  		<Button
  		  id="_TKA_PO_TBL_dw_ev"
  		  variant="primary"
  		  onClick={() => hapus(selectedKonfirmasiHapusPreOrder)}
  		>
  		  Hapus
  		</Button>
  		</Modal>,
  </>
  )
};

export default PreOrderTable;
