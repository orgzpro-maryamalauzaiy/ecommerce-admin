import { useState } from "react";
import { CheckmarkOutline, CloseOutline } from "react-ionicons";
// import supabase from "configs/supabase";
// import { ColumnData } from "../types";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import axios from 'axios'

const BASE_URL = import.meta.env.VITE_SERVER_MODE === 'development' ? import.meta.env.VITE_DEV_URL : import.meta.env.VITE_PROD_URL

// const ORGZ_ID = process.env.REACT_APP_ORGZ_ID

let datas = []

await axios.get(`${BASE_URL}/balances/flows`, {withCredentials: true})
						.then(result => {
							console.log('result', result)
							if(result.status === 200){
								datas = result.data.data
							}
						})

const deleteWithdraw = async (id) => {
	// const { error } = await supabase
	// 										.from('orgz_cash_flows')
	// 										.delete()
	// 										.eq('id', id)
	// 	if(!error){
	// 		toast.success('Berhasil menghapus penarikan')
	// 	}else{
	// 		toast.error('Gagal menghapus penarikan: ' + error)
	// 	}
}

// const { data: categorys, error } = await supabase
// 									.from('orgz_categorys')
// 									.select('id,type,title,slug,thumbnail,price,views,rating,subcategory_id,promote_text,description, orgz_subcategory(name, code)')
// 									.eq('orgz_id', ORGZ_ID)
// 									.eq('type', 'classes')

// if(categorys && categorys.length > 0){
// 	console.log('categorys--', categorys)

// 	datas = categorys.map(category => {return {id: category.id, type: category.type, title: category.title, slug: category.slug, thumbnail: category.thumbnail, price: category.price, views: category.views, rating:category.rating, subcategory_id: category.subcategory_id, subcategory_code: category.orgz_subcategory.code, subcategory_name: category.orgz_subcategory.name}})

// 	console.log('categorys-', datas)
// }else{
// 	// setError(true)
// 	// setErrorMessage(error)
// 	toast('Error retrive data from server.')
// }
// const types = datas['type']

// console.log('types', types)

export const data = {
	'No. Penarikan': {
		values: datas.map(cash_flow => cash_flow.withdraw_number),
		classNames: (value) =>
			value === "Jane Smith" || value === "Emma Martinez"
				? "text-green-400 font-medium"
				: "text-gray-600",
		renderValue: (value) => {
			return (
				// <div className='font-medium'>
					<Link to={`/admin/balances/${datas.map(cash_flow => cash_flow.withdraw_number)}`}>{value}</Link>
				// </div>
			)
		}
	},
	'Saldo Terakhir': {
		values: datas.map(cash_flow => cash_flow.last_balance),
		classNames: (value) =>
			value === "Jane Smith" || value === "Emma Martinez"
				? "text-green-400 font-medium"
				: "text-gray-600",
		renderValue: (value) => {
			return (
						`${formatCurrency(value || 0, 'IDR')}`
			)
		}
	},
	// 'Debit Terakhir': {
	// 	values: `${formatCurrency(datas.map(cash_flow => cash_flow.last_debit), 'IDR')}`,
	// 	classNames: (value) =>
	// 		value === "Jane Smith" || value === "Emma Martinez"
	// 			? "text-green-400 font-medium"
	// 			: "text-gray-600",
	// },
	'Jumlah Penarikan': {
		values: datas.map(cash_flow => cash_flow.request_withdraw),
		classNames: (value) =>
			value === "Jane Smith" || value === "Emma Martinez"
				? "text-green-400 font-medium"
				: "text-gray-600",
		renderValue: (value) => {
			return (
						`${formatCurrency(value || 0, 'IDR')}`
			)
		}
	},
	'Biaya Admin': {
		values: datas.map(cash_flow => cash_flow.admin_fee),
		renderValue: (value) => {
			return (
						`${formatCurrency(value || 0, 'IDR')}`
			)
		}
	},
	'Total Penarikan': {
		values: datas.map(cash_flow => cash_flow.total_debit),
		classNames: (value) =>
			value === "Jane Smith" || value === "Emma Martinez"
				? "text-green-400 font-medium"
				: "text-gray-600",
		renderValue: (value) => {
			return (
						`${formatCurrency(value || 0, 'IDR')}`
			)
		}
	},
	'Status': {
		values: datas.map(cash_flow => cash_flow.is_complete),
		// classNames: (value) =>
		// 	value === "successed"
		// 		? "p-5 rounded rounded-lg bg-green-500"
		// 		: value === "pending"? "rounded rounded-sm bg-yellow-500": "rounded rounded-sm bg-red-500",
		renderValue: (value) => {
			if (value === true) {
				return (
					<div className={`font-medium px-3 py-2 m-3 rounded-sm bg-green-500`}>
						{'SELESAI'}
					</div>
				);
			}
			if (value === false) {
				return (
					<div className={`font-medium px-3 py-2 m-3 rounded-sm bg-yellow-500`}>
						{'PENDING'}
					</div>
				);
			}
			// if (value === "failed") {
			// 	return (
			// 		<div className={`font-medium px-3 py-2 m-3 rounded-sm bg-red-500`}>
			// 			{value}
			// 		</div>
			// 	);
			// }
			return value;
		},
		// {
    //       accessorKey: "id",
    //       header: "Action",
    //       cell: (info) => <>
    //           <button type='button' className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600"
    //                 onClick={() => navigate('/categories/' + info.getValue() as string)}
    //               >
    //                 Detail
    //           </button>
    //           <button type='button' className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600"
    //                 onClick={() => deleteCategories(info.getValue() as string)}
    //               >
    //                 Hapus
    //           </button>
    //       </>,
    //     },
		},
		'Aksi': {
			values: datas?.map(cash_flow => cash_flow.id),
			renderValue: (value) => {
				return (
					<>
							<Link to={`/admin/balances/${value}`} className="rounded-lg bg-[#35a4e5] p-2">
								<Eye/>
							</Link>
							{/* <button
														onClick={addNewItem}
														className="rounded-lg bg-[#35a4e5] p-2"
														// bg-[#303030]
													>
														<PencilOutline
															width={"26px"}
															height={"26px"}
															cssClasses={"!text-[#99e5be] cursor-pointer"}
														/>
													</button> */}
							{/* <button type='button' className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600"
										onClick={() => navigate('/balances/' + value)}
									>
										Detail
							</button> */}

							<button type='button' className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium transition rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600"
										onClick={() => deleteWithdraw(value)}
									>
										Hapus
							</button>
					</>

				)
			}
		}

};