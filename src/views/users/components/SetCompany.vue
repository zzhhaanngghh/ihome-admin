<template>
  <el-dialog
    title="公司信息"
    :visible.sync="dialogFormVisible"
    width="500px"
    @close="close"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="80px">
      <el-form-item label="公司名称" prop="companyName">
        <el-input v-model.trim="form.companyName" autocomplete="off"></el-input>
      </el-form-item>
      <el-form-item label="公司描述" prop="companyDes">
        <el-input
          v-model.trim="form.companyDes"
          type="textarea"
          autocomplete="off"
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
  export default {
    name: 'SetCompany',
    data() {
      return {
        form: {},
        rules: {
          companyName: [
            { required: true, trigger: 'blur', message: '请输入公司名称' },
          ],
          companyDes: [
            { required: true, trigger: 'blur', message: '请输入公司描述' },
          ],
        },
        dialogFormVisible: false,
        show: false,
      }
    },
    methods: {
      showEdit(row) {
        if (row) {
          this.show = true
          this.form.userId = row.userId
          this.getInfo()
        }
        this.dialogFormVisible = true
      },
      close() {
        this.$refs['form'].resetFields()
        this.form = this.$options.data().form
        this.dialogFormVisible = false
      },
      async getInfo() {
        const { data } = await getCompanyInfo(String(this.form.userId))
        data.body === null ? this.form : (this.form = data.body)
      },
      save() {
        this.$refs['form'].validate(async (valid) => {
          if (valid) {
            const { data } = await setCompanyInfo(this.form)
            this.$baseMessage(data.message, 'success')
            this.$emit('fetch-data')
            this.close()
          } else {
            return false
          }
        })
      },
    },
  }
</script>
