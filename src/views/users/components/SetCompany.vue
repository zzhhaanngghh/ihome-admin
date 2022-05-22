<template>
  <el-dialog
    title="地产信息"
    :visible.sync="dialogFormVisible"
    width="500px"
    @close="close"
  >
    <el-form ref="form" :model="form" label-width="80px">
      <el-form-item label="公司介绍">
        <el-upload
          ref="imageUrl"
          :file-list="pixList1"
          action="imageUrl"
          :before-upload="imageUrlBeforeUpload"
          name="file"
          :http-request="uploadImage"
        >
          <el-button size="small" type="primary" icon="el-icon-upload">
            点击上传
          </el-button>
        </el-upload>
      </el-form-item>
      <el-form-item label="介绍描述">
        <el-input
          v-model.trim="form.companyDes"
          type="textarea"
          autocomplete="off"
          placeholder="请输入介绍描述"
        ></el-input>
      </el-form-item>
      <el-form-item label="楼盘信息">
        <el-upload
          ref="imageUrl"
          :file-list="pixList2"
          action="imageUrl"
          :before-upload="imageUrlBeforeUpload"
          name="file"
          :http-request="uploadImage1"
        >
          <el-button size="small" type="primary" icon="el-icon-upload">
            点击上传
          </el-button>
        </el-upload>
      </el-form-item>
      <el-form-item label="楼盘描述">
        <el-input
          v-model.trim="form.estateDes"
          type="textarea"
          autocomplete="off"
          placeholder="请输入楼盘描述"
        ></el-input>
      </el-form-item>
      <el-form-item label="公司动态">
        <el-upload
          ref="imageUrl"
          :file-list="pixList3"
          action="imageUrl"
          :before-upload="imageUrlBeforeUpload"
          name="file"
          :http-request="uploadImage2"
        >
          <el-button size="small" type="primary" icon="el-icon-upload">
            点击上传
          </el-button>
        </el-upload>
      </el-form-item>
      <el-form-item label="动态描述">
        <el-input
          v-model.trim="form.newsDes"
          type="textarea"
          autocomplete="off"
          placeholder="请输入动态描述"
        ></el-input>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="close">取 消</el-button>
      <el-button type="primary" @click="save">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
  import { setCompanyInfo, getCompanyInfo } from '@/api/develop'
  import { upload } from '@/api/upload'
  export default {
    name: 'SetCompany',
    data() {
      return {
        form: {
          imgs: [],
          imgs1: [],
          imgs2: [],
          newsDes: '',
          estateDes: '',
          companyDes: '',
        },
        dialogFormVisible: false,
        show: false,
        pixList1: [],
        pixList2: [],
        pixList3: [],
        row: {},
      }
    },
    methods: {
      imageUrlBeforeUpload(file) {
        let isRightSize = file.size / 1024 / 1024 < 2
        if (!isRightSize) {
          this.$message.error('文件大小超过 2MB')
        }
        return isRightSize
      },
      async uploadImage(param) {
        const formData = new FormData()
        formData.append('fileType', 1)
        formData.append('file', param.file)
        console.log(formData)
        const { data } = await upload(formData)
        this.form.imgs.push(data.body.fileId)
      },
      async uploadImage1(param) {
        const formData = new FormData()
        formData.append('fileType', 1)
        formData.append('file', param.file)
        console.log(formData)
        const { data } = await upload(formData)
        this.form.imgs1.push(data.body.fileId)
      },
      async uploadImage2(param) {
        const formData = new FormData()
        formData.append('fileType', 1)
        formData.append('file', param.file)
        console.log(formData)
        const { data } = await upload(formData)
        this.form.imgs2.push(data.body.fileId)
      },
      showEdit(row) {
        this.form = {
          imgs: [],
          imgs1: [],
          imgs2: [],
          newsDes: '',
          estateDes: '',
          companyDes: '',
        }
        if (row.id) {
          console.log(row)

          this.row = row
          this.show = true
          this.form.userId = row.userId
          this.getInfo()
        }
        this.dialogFormVisible = true
      },
      close() {
        this.$refs['form'].resetFields()
        this.form = this.$options.data().form
        this.form = {
          imgs: [],
          imgs1: [],
          imgs2: [],
          newsDes: '',
          estateDes: '',
          companyDes: '',
        }
        this.pixList1 = []
        this.pixList2 = []
        this.pixList3 = []
        this.dialogFormVisible = false
      },
      async getInfo() {
        const { data } = await getCompanyInfo(String(this.form.userId))
        data.body === null ? this.form : (this.form = data.body)
      },
      save() {
        this.$refs['form'].validate(async (valid) => {
          if (valid) {
            if (this.form.imgs.length == 0) {
              this.$baseMessage('请上传公司图片', 'warning')
              return
            } else if (this.form.companyDes == '') {
              this.$baseMessage('请填写公司描述', 'warning')
              return
            } else if (this.form.imgs1.length == 0) {
              this.$baseMessage('请上传楼盘图片', 'warning')
              return
            } else if (this.form.estateDes == '') {
              this.$baseMessage('请填写楼盘描述', 'warning')
            } else if (this.form.imgs2.length == 0) {
              this.$baseMessage('请上传资讯图片', 'warning')
              return
            } else if (this.form.newsDes == '') {
              this.$baseMessage('请填写资讯描述', 'warning')
              return
            }
            let _push_form = {}
            _push_form.companyName = this.row.businessEstateName
            _push_form.userId = this.row.id
            _push_form.companyDes = JSON.stringify(this.form)
            const { data } = await setCompanyInfo(_push_form)
            if (data.status == 0) {
              this.$baseMessage('设置地产信息成功！', 'success')
              this.$emit('fetch-data')
              this.close()
            } else {
              this.$baseMessage(data.message, 'error')
            }
          } else {
            return false
          }
        })
      },
    },
  }
</script>
