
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
import { isMobile } from '@/commons/utils/responsive';
import {
  ALLOWED_PERMISSIONS,
  findAllowedPermission,
} from "@/commons/constants/allowedPermission";
import cleanFormData from "@/commons/utils/cleanFormData";
import { notifyError, notifySuccess } from "@/commons/utils/toaster";
import getPesananData from '../services/getPesananData'
import updateManajemenPesanan from '../services/updateManajemenPesanan'
import * as Layouts from "@/commons/layouts";	
const PesananTable = ({ listPesanan,
		 
		 

	}) => {
  const { checkPermission } = useAuth();
  const [selectedUpdateStatusPesanan, setSelectedUpdateStatusPesanan] = React.useState(null);
  const navigate = useNavigate();
  const detail = async (pesananItem) => {
    isMobile() && navigate(`/manajemenpesanan/${pesananItem.id_pesanan}`
    );
  };
  const [showModalUpdateStatusPesanan, setShowModalUpdateStatusPesanan] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [pesananData, setPesananData] = React.useState()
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
  } = useForm({ defaultValues: pesananData })
  
  
  
  
  
  
  
  
  const submit = (data) => {
    const cleanData = cleanFormData(data)
    updateManajemenPesanan({
      ...cleanData,
    })
    .then(({ data: { data } }) => {
     navigate(`/manajemenpesanan`)
  	notifySuccess(`Update ManajemenPesanan berhasil!`);
  	setShowModalUpdateStatusPesanan(false)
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
  if( showModalUpdateStatusPesanan && selectedUpdateStatusPesanan){
  	const fetchData = async () => {
  		try {
  			setIsLoading(prev => ({...prev, updateStatusPesanan: true}))
  			const { data: pesananData } = await getPesananData({ 
  id_pesanan :  selectedUpdateStatusPesanan?.id_pesanan
  })
  			setPesananData(pesananData.data)
  				reset(pesananData.data)
  		} finally {
  			setIsLoading(prev => ({...prev, updateStatusPesanan: false}))
  		}
  	}
  	fetchData();
  }
  }, [showModalUpdateStatusPesanan,selectedUpdateStatusPesanan]);
  
  return (
  <>
    <Layouts.ListComponentTableLayout
  	  items={[listPesanan]}
  	  detail={detail}
  	  itemsAttrs={[
          {
            id: "idPesanan",
            condition: "",
            label: "Id Pesanan",
            featureName: "id_pesanan",
            editable: false
          }
  ,        {
            id: "status",
            condition: "",
            label: "Status",
            featureName: "status",
            editable: false
          }
  ,        {
            id: "tanggalPesan",
            condition: "",
            label: "Tanggal Pesan",
            featureName: "tanggal_pesan",
            editable: false
          }
  ,        {
            id: "totalHarga",
            condition: "isCurrency",
            label: "Total Harga",
            featureName: "total_harga",
            editable: false
          }
  ]}
        itemsEvents={(pesananItem) => [
          <Link to={`/manajemenpesanan/${pesananItem.id_pesanan}`}>
            <Button
              id="_TKA_MP_TBL_lst_det"
              size="sm"
              variant=
                  "primary"
            >
              Detail
            </Button>
          </Link>
  ,
          <Link to=''>
    <Button
      id="_TKA_MP_TBL_lst_upd"
      size="sm"
      variant=
                  "secondary"
      onClick={() => {
        setSelectedUpdateStatusPesanan(pesananItem);
        setShowModalUpdateStatusPesanan(true);
      }}
    >
      UpdateStatus
    </Button>
  </Link>
        ]}
  	/>
  		<Modal
  		isShow={showModalUpdateStatusPesanan}
  		title={"Update Status Pesanan"}
  		>
  		{ 
  		    isLoading.updateStatusPesanan  ? (
  		    <div className="flex justify-center items-center h-full">
  		      <Spinner />
  		    </div>
  		  ) : (
  		 	 <>
  			  {pesananData && (
  				 <div className="grid grid-cols-1  gap-6">
  				  <Layouts.FormModalLayout
  					  onSubmit={handleSubmit(submit)}
  				
  				    vas={[
  					  ]}
  				
  					  formFields={[
  					    
  					          <Controller
  					            key="status"
  					            name="status"
  					            control={control}
  					            render={({ field, fieldState }) => (
  					            <InputField
  					              label="Status"
  					              placeholder="Masukkan status"
  					              defaultValue={pesananData.status}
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
  				          defaultValue={pesananData.status}
  				          fieldState={fieldState}
  				          {...field}
  				          isRequired={false}
  				        />
  				        )}
  				      />
  				
  					  ,
  				
  					  ]}
  				
  					  itemsEvents={[
  					    <Button id="_TKA_MP_TBL_uf_s" key="Submit" type="submit" variant="primary">Submit</Button>
  				,
  					  <Link className={`w-full`}  to=''><Button id="batal" className={`w-full`} variant="tertiary" onClick={() => setShowModalUpdateStatusPesanan(false)}>Batal</Button></Link>
  				    ]}
  				  />
  		    	</div>
  				)}
  			 </>
  		  )
  		}
  		
  		
  		</Modal>,
  </>
  )
};

export default PesananTable;
