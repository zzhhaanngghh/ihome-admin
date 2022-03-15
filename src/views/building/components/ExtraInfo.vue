<template>
  <el-dialog
    :title="title"
    :visible.sync="dialogFormVisible"
    width="600px"
    @close="close"
  >
    <vab-upload
      ref="vabUpload"
      url="/upload"
      name="file"
      :limit="6"
      :size="2"
    ></vab-upload>
    <el-card shadow="hover">
      <el-form ref="form" :model="form" :rules="rules" label-width="80px">
        <el-form-item label="地产名称" prop="floorName">
          <el-input v-model.trim="form.floorName" autocomplete="off"></el-input>
        </el-form-item>
        <el-form-item label="样图" prop="imgs">
          <el-button type="primary" @click="handleShow({ key: 'value' })">
            点击上传
          </el-button>
        </el-form-item>
        <el-row>
          <el-col :span="12">
            <el-form-item label="最低价格">
              <el-input
                v-model.trim="form.priceMin"
                autocomplete="off"
              ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最高价格">
              <el-input
                v-model.trim="form.priceMax"
                autocomplete="off"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="地产标签">
          <el-select
            v-model="value1"
            multiple
            collapse-tags
            placeholder="请选择"
            size="medium"
          >
            <el-option
              v-for="item in buildingTags"
              :key="item.constantId"
              :label="item.constantValue"
              :value="item.constantId"
            ></el-option>
          </el-select>
          <!-- <el-input v-model.trim="form.tags" autocomplete="off"></el-input> -->
        </el-form-item>
        <!-- 添加户型 -->

        <el-button @click="addHouseType">新增户型</el-button>
        <!-- <el-input v-model.trim="form.tags" autocomplete="off"></el-input> -->
      </el-form>
    </el-card>

    <div slot="footer" class="dialog-footer">
      <el-button @click="close">取 消</el-button>
      <el-button type="primary" @click="save">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
  import { Register, updateUserInfo } from '@/api/user'
  import { getByType, getHouseType } from '@/api/tag'
  import VabUpload from './VabUpload.vue'

  export default {
    name: 'ExtraInfo',
    components: { VabUpload },
    data() {
      return {
        buildingTags: [],
        options: [
          {
            value: '选项1',
            label: '黄金糕',
          },
          {
            value: '选项2',
            label: '双皮奶',
          },
          {
            value: '选项3',
            label: '蚵仔煎',
          },
          {
            value: '选项4',
            label: '龙须面',
          },
          {
            value: '选项5',
            label: '北京烤鸭',
          },
        ],
        value1: [],
        // StatusOptions : [{ key: '1', display_name: '游客' },{ key: '2', display_name: '业主' },{ key: '3', display_name: '开发商' },{ key: '4', display_name: '驻场人员' },{ key: '5', display_name: '管理员' }],
        form: {
          userName: '',
          phone: '',
          roleId: '4',
          floorName: '',
          password: '',
        },
        rules: {
          userName: [
            { required: true, trigger: 'blur', message: '请输入用户昵称' },
          ],
          phone: [{ required: true, trigger: 'blur', message: '请输入手机号' }],
          password: [
            { required: true, trigger: 'blur', message: '请输入密码' },
          ],
        },
        title: '',
        dialogFormVisible: false,
        show: false,
      }
    },
    created() {
      // this.form.roleId=this.StatusOptions[3].key
      this.fetchBuildingTagData()
    },

    methods: {
      handleShow(data) {
        this.$refs['vabUpload'].handleShow(data)
      },
      showEdit(row) {
        if (row) {
          this.title = '配置额外信息'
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
            if (this.title == '添加驻场人员') {
              const { msg } = await Register(this.form)
              this.$baseMessage(msg, 'success')
              this.$emit('fetch-data')
              this.close()
            } else {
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
      async fetchBuildingTagData() {
        let pushData = {}
        pushData.type = 4
        const { data } = await getByType(pushData)
        this.buildingTags = data.body
        this.$baseNotify('地产标签获取完毕！', '成功', 'success', 'top-right')
      },
    },
  }
</script>
<style lang="scss" scoped>
  .vab-upload {
    z-index: 9999 !important;
  }
</style>
