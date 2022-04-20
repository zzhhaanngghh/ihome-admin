<template>
  <div class="list-container">
    <el-divider>质量问题维护</el-divider>
    <vab-query-form>
      <vab-query-form-left-panel :span="12">
        <el-button icon="el-icon-plus" type="primary" @click="handleAdd">
          添加
        </el-button>
      </vab-query-form-left-panel>
    </vab-query-form>
    <el-table
      ref="tableSort"
      v-loading="listLoading"
      :data="list"
      :element-loading-text="elementLoadingText"
    >
      <el-table-column
        show-overflow-tooltip
        prop="constantId"
        label="问题ID"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        prop="constantValue"
        label="问题名称"
      ></el-table-column>
      <el-table-column show-overflow-tooltip label="操作" width="200">
        <template #default="{ row }">
          <el-button
            type="danger"
            icon="el-icon-delete"
            @click="handleDelete(row)"
          ></el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog title="新建问题项" :visible.sync="dialogFormVisible">
      <el-form ref="ruleForm" :model="form" :rules="rules">
        <el-form-item label="问题名称" label-width="120px" prop="constantValue">
          <el-input
            v-model.trim="form.constantValue"
            autocomplete="off"
          ></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')">
          确 定
        </el-button>
      </div>
    </el-dialog>
    <!-- 地产选择框 -->
  </div>
</template>
<script>
  import { getByType, addConstant } from '@/api/tag'
  export default {
    name: 'List',
    data() {
      return {
        list: [],
        listLoading: true,
        layout: 'total, sizes, prev, pager, next, jumper',
        background: true,
        elementLoadingText: '正在加载...',
        form: { constantType: 5 },
        dialogFormVisible: false,
        rules: {
          estateName: [
            {
              required: true,
              message: '请输入地产名称',
              trigger: 'blur',
            },
          ],
        },
      }
    },
    created() {
      this.fetchData()
    },
    mounted() {},
    methods: {
      submitForm(formName) {
        this.$refs[formName].validate(async (valid) => {
          if (valid) {
            const { data } = await addConstant(this.form)
            if (data.message == '成功') {
              this.$baseNotify('添加成功！', '成功', 'success', 'top-right')
              this.dialogFormVisible = false
              this.fetchData()
            } else {
              this.$baseNotify('添加失败', '失败', 'error', 'top-right')
            }
          } else {
            console.log('error submit!!')
          }
        })
      },
      handleAdd() {
        this.dialogFormVisible = true
      },
      handleDelete(row) {
        if (row.constantId) {
          this.$baseConfirm('你确定要删除当前项吗', null, async () => {
            //todo:delete op
            // const { msg } = await doDelete({ ids: row.id })
            this.$baseMessage('删除成功！', 'success')
            this.fetchData()
          })
        } else {
          this.$baseMessage('未选中任何行', 'error')
          return false
        }
      },
      async fetchData() {
        this.listLoading = true
        let pushData = {}
        pushData.type = 5
        const { data } = await getByType(pushData)
        this.list = data.body
        this.$baseNotify('数据获取完毕！', '成功', 'success', 'top-right')
        setTimeout(() => {
          this.listLoading = false
        }, 500)
      },
    },
  }
</script>
