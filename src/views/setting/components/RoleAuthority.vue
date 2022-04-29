<template>
  <el-dialog
    :title="title"
    :visible.sync="dialogFormVisible"
    width="500px"
    @close="close"
  >
    <el-form ref="form" :model="form" :rules="rules" label-width="80px">
      <el-form-item label="用户昵称" prop="userName">
        <el-input v-model.trim="form.userName" autocomplete="off"></el-input>
      </el-form-item>
      <el-form-item label="手机号码" prop="phone">
        <el-input
          v-model.trim="form.phone"
          autocomplete="off"
          :disabled="show"
        ></el-input>
      </el-form-item>
      <el-form-item label="用户类型" prop="roleId">
        <el-select v-model="form.roleId">
          <el-option label="管理员" value="5"></el-option>
          <el-option label="游客" value="1"></el-option>
          <el-option label="会员" value="2"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="微信ID" prop="wxId">
        <el-input
          v-model.trim="form.wxId"
          autocomplete="off"
          :disabled="show"
        ></el-input>
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model.trim="form.password" autocomplete="off"></el-input>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="close">取 消</el-button>
      <el-button type="primary" @click="save">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
  import { updateUserInfo } from '@/api/user'

  export default {
    name: 'RoleAuthority',
    data() {
      return {
        form: {
          userName: '',
          phone: '',
          roleId: '',
          wxId: '',
          password: '',
        },
        rules: {
          permission: [
            { required: true, trigger: 'blur', message: '请输入权限码' },
          ],
          userName: [
            { required: true, trigger: 'blur', message: '请输入用户昵称' },
          ],
          phone: [
            { required: true, trigger: 'blur', message: '请输入手机号' },
            {
              pattern: /^1[3|5|7|8|9]\d{9}$/,
              message: '请输入正确的号码格式',
              trigger: 'change',
            },
          ],
          roleId: [
            { required: true, trigger: 'blur', message: '请输入用户类型' },
          ],
          wxId: [{ required: true, trigger: 'blur', message: '请输入微信ID' }],
          password: [
            { required: true, trigger: 'blur', message: '请输入密码' },
          ],
        },
        title: '',
        dialogFormVisible: false,
        show: false,
      }
    },
    created() {},
    methods: {
      showEdit(row) {
        if (!row) {
          this.title = '添加'
          this.show = false
        } else {
          this.title = '编辑'
          this.show = true
          console.log(row)
          this.form = Object.assign({}, row)
        }
        this.dialogFormVisible = true
      },
      close() {
        this.$refs['form'].resetFields()
        this.form = this.$options.data().form
        this.dialogFormVisible = false
      },
      save() {
        this.$refs['form'].validate(async (valid) => {
          if (valid) {
            if (this.title == '编辑') {
              const { msg } = await updateUserInfo(this.form)
              this.$baseMessage(msg, 'success')
              this.$emit('fetch-data')
              this.close()
            }
          } else {
            return false
          }
        })
      },
    },
  }
</script>
