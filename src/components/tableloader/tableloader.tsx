import React from 'react'

export default function Tableloader() {
  const tableHeaders = ['No', 'title', 'DESCRIPTION', 'action', 'FRONTEND']
  return (
    <>
      <div className='flex flex-col container mx-auto mt-10 '>
        <div className='-m-1.5 overflow-x-auto'>
          <div className='p-1.5 min-w-full inline-block align-middle'>
            <div className='overflow-hidden'>
              <table className='animate-pulse min-w-full divide-y divide-gray-200 dark:divide-gray-700'>
                <thead>
                  <tr>
                    {tableHeaders.map((header, index) => (
                      <th
                        key={index}
                        scope='col'
                        className={`px-2 py-3 h-2 text-left ${header === 'No' ? 'w-[20px]' : ''}   bg-CustomDarkGreen uppercase border`}></th>
                    ))}
                  </tr>
                </thead>
                <tbody className='divide-y divide-gray-200 dark:divide-gray-700 '>
                  <tr>
                    {tableHeaders.map((header, index) => (
                      <td key={index} scope='col' className={` p-3  m-3 text-left   uppercase border`}>
                        <div className={`${header === 'No' ? 'w-[20px]' : ''}  h-[20px] bg-gray-300 `}></div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    {tableHeaders.map((header, index) => (
                      <td key={index} scope='col' className={` p-3  m-3 text-left   uppercase border`}>
                        <div className={`${header === 'No' ? 'w-[20px]' : ''}  h-[20px] bg-gray-300 `}></div>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    {tableHeaders.map((header, index) => (
                      <td key={index} scope='col' className={` p-3  m-3 text-left   uppercase border`}>
                        <div className={`${header === 'No' ? 'w-[20px]' : ''}  h-[20px] bg-gray-300 `}></div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
