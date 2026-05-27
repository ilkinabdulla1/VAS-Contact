import React from 'react'

const HomePage = () => {
  return (
   <div className="right_col ms-5" role="main" style={{minHeight: 631,color:"#fff"}}>
  <h1>Təlimatlar <font color="green">⬇</font>
  </h1>
  <p>1.Saytın quruluşu sol yandakı menyudan idarə olunur.</p>
  <p>2.Link (<font color="green">URL</font>) adlarına eyni adla adlandırmaq <font color="red">qadağandır.</font> Çünki, hər bir link (<font color="green">URL</font>) ayrı bir səhifəni təmsil edir.</p>
  <p>2.1.Link (<font color="green">URL</font>) adlandırarkən <b>İngilis Əlifbasından başqa əlifbadan və simbollardan</b> istifadə etmək <font color="red">qadağandır.</font>
  </p>
  <p>3.Admin Panelə daxil olduqdan və əməliyyatları yerinə yetirdikdən sonra Admin Paneldən <font color="green">Təhlükəsiz Çıxış</font> etməyiniz təhlükəsizlik baxımından <font color="red">vacibdir.</font>
  </p>
  <p>4. <span className="required text-danger">*</span> işarəsi olan xanaları doldurmaq <font color="red">vacibdir.</font>
  </p>
</div>

  )
}

export default HomePage